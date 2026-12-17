import 'dotenv/config';
import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { deleteCookie, getCookie, setCookie } from 'hono/cookie';
import { cors } from 'hono/cors';
import { pool, query, withTransaction } from './db.js';
import { hashPassword, hashToken, newSessionToken, verifyPassword } from './auth.js';
import { presignR2, r2Configured, safeDocumentKey } from './storage.js';

const app = new Hono();
const PORT = Number(process.env.PORT ?? 8787);
const COOKIE_NAME = 'peptides_session';
const SESSION_DAYS = 7;
const allowedOrigins = (process.env.CORS_ORIGINS ?? '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use('*', cors({
  origin: (origin) => (allowedOrigins.includes(origin) ? origin : ''),
  allowHeaders: ['Content-Type'],
  allowMethods: ['GET', 'POST', 'PATCH', 'OPTIONS'],
  credentials: true,
}));

// In-process limiter: adequate for a single local API instance; replace with a
// shared store (Redis/Postgres) before running multiple API replicas.
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(key: string, limit: number, windowMs: number): { ok: boolean; retryAfter: number } {
  const now = Date.now();
  const bucket = rateBuckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, retryAfter: 0 };
  }
  bucket.count += 1;
  if (bucket.count <= limit) return { ok: true, retryAfter: 0 };
  return { ok: false, retryAfter: Math.ceil((bucket.resetAt - now) / 1000) };
}
function clientIp(c: any): string {
  return c.req.header('cf-connecting-ip') ?? c.req.header('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
}
function rateLimited(c: any, retryAfter: number): Response {
  c.header('Retry-After', String(retryAfter));
  return c.json({ error: 'too many requests; try again later' }, 429);
}

// Cookie-authenticated mutations must come from an allowed browser origin.
// A dedicated CSRF token remains on the production hardening list.
app.use('/api/v1/*', async (c, next) => {
  const mutating = ['POST', 'PATCH', 'PUT', 'DELETE'].includes(c.req.method);
  if (mutating && getCookie(c, COOKIE_NAME)) {
    const origin = c.req.header('origin');
    if (origin && !allowedOrigins.includes(origin)) return c.json({ error: 'origin not allowed' }, 403);
  }
  return next();
});

type User = { id: string; email: string; display_name: string | null; roles: string[] };

async function currentUser(c: any): Promise<User | null> {
  const token = getCookie(c, COOKIE_NAME);
  if (!token) return null;
  const rows = await query<User>(
    `select u.id, u.email, u.display_name,
            coalesce(array_agg(r.code) filter (where r.code is not null), '{}') as roles
       from sessions s
       join users u on u.id = s.user_id
       left join user_roles ur on ur.user_id = u.id
       left join roles r on r.id = ur.role_id
      where s.token_hash = $1 and s.revoked_at is null and s.expires_at > now() and u.is_active
      group by u.id, u.email, u.display_name`,
    [hashToken(token)],
  );
  return rows[0] ?? null;
}

async function requireUser(c: any, roles?: string[]): Promise<User | Response> {
  const user = await currentUser(c);
  if (!user) return c.json({ error: 'authentication required' }, 401);
  if (roles && !user.roles.some((role) => roles.includes(role))) {
    return c.json({ error: 'insufficient permissions' }, 403);
  }
  return user;
}

const allowedFields = ['name', 'summary', 'verification', 'review_state', 'metadata'] as const;

app.get('/api/v1/health', async (c) => {
  await pool.query('select 1');
  return c.json({ ok: true, service: 'peptidesapi-api', version: '0.1.0' });
});

app.post('/api/v1/auth/login', async (c) => {
  const limit = checkRateLimit(`login:${clientIp(c)}`, 10, 15 * 60 * 1000);
  if (!limit.ok) return rateLimited(c, limit.retryAfter);
  const body = await c.req.json<{ email?: string; password?: string }>().catch(() => ({} as { email?: string; password?: string }));
  const email = String(body.email ?? '').trim().toLowerCase();
  const password = String(body.password ?? '');
  if (!email || !password) return c.json({ error: 'email and password required' }, 400);

  const rows = await query<{ id: string; password_hash: string; is_active: boolean }>(
    'select id, password_hash, is_active from users where email = $1',
    [email],
  );
  const user = rows[0];
  if (!user || !user.is_active || !verifyPassword(password, user.password_hash)) {
    return c.json({ error: 'invalid credentials' }, 401);
  }

  const token = newSessionToken();
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await query(
    'insert into sessions (user_id, token_hash, expires_at, ip, user_agent) values ($1,$2,$3,$4,$5)',
    [user.id, hashToken(token), expires, c.req.header('cf-connecting-ip') ?? null, c.req.header('user-agent') ?? null],
  );
  await query('update users set last_login_at = now() where id = $1', [user.id]);
  await query(
    'insert into audit_log (actor_user_id, action, target_type, target_id) values ($1,$2,$3,$4)',
    [user.id, 'auth.login', 'user', user.id],
  );

  setCookie(c, COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'Lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
  return c.json({ ok: true });
});

app.post('/api/v1/auth/logout', async (c) => {
  const token = getCookie(c, COOKIE_NAME);
  if (token) {
    await query('update sessions set revoked_at = now() where token_hash = $1', [hashToken(token)]);
  }
  deleteCookie(c, COOKIE_NAME, { path: '/' });
  return c.json({ ok: true });
});

app.get('/api/v1/auth/me', async (c) => {
  const user = await requireUser(c);
  if (user instanceof Response) return user;
  return c.json({ user });
});

const collectionPortal: Record<string, { portal: string; entityType: string }> = {
  molecules: { portal: 'data', entityType: 'molecule' },
  products: { portal: 'data', entityType: 'api_product' },
  modifications: { portal: 'data', entityType: 'modification' },
  quality: { portal: 'data', entityType: 'quality_record' },
  documents: { portal: 'data', entityType: 'document' },
  regulatory: { portal: 'data', entityType: 'regulatory_record' },
  targets: { portal: 'research', entityType: 'target' },
  publications: { portal: 'research', entityType: 'publication' },
  trials: { portal: 'research', entityType: 'clinical_trial' },
  patents: { portal: 'research', entityType: 'patent' },
  processes: { portal: 'tech', entityType: 'process' },
  materials: { portal: 'tech', entityType: 'material' },
  equipment: { portal: 'tech', entityType: 'equipment' },
  methods: { portal: 'tech', entityType: 'analytical_method' },
  manufacturers: { portal: 'market', entityType: 'manufacturer' },
  sites: { portal: 'market', entityType: 'site' },
  suppliers: { portal: 'market', entityType: 'supplier' },
  signals: { portal: 'market', entityType: 'procurement_record' },
};

app.post('/api/v1/entities', async (c) => {
  const user = await requireUser(c, ['editor', 'reviewer', 'admin']);
  if (user instanceof Response) return user;
  const body = await c.req.json<Record<string, any>>().catch(() => ({} as Record<string, any>));
  const id = String(body.id ?? '').trim().toUpperCase();
  const collection = String(body.collection ?? '').trim();
  const name = String(body.name ?? '').trim();
  const summary = String(body.summary ?? '').trim();
  if (!/^[A-Z]{2,6}-[0-9]{6}$/.test(id)) return c.json({ error: 'id must look like MOL-000001' }, 400);
  const meta = collectionPortal[collection];
  if (!meta) return c.json({ error: 'unknown collection' }, 400);
  if (!name || name.length > 200) return c.json({ error: 'name required (max 200 chars)' }, 400);
  if (summary.length > 2000) return c.json({ error: 'summary too long' }, 400);
  try {
    await withTransaction(async (client) => {
      await client.query(
        `insert into entities (id, entity_type, portal, collection, slug, name, summary, verification, review_state)
         values ($1,$2,$3,$4,$5,$6,$7,'sample','draft')`,
        [id, meta.entityType, meta.portal, collection, id.toLowerCase(), name, summary],
      );
      if (collection === 'documents') {
        await client.query(
          `insert into documents (entity_id, document_type, title, visibility)
           values ($1, 'OTHER', $2, 'internal') on conflict (entity_id) do nothing`,
          [id, name],
        );
      }
      await client.query(
        `insert into data_revisions (entity_id, revision_no, changed_by, change_type, new_value, note)
         values ($1,1,$2,'create',$3,'admin create')`,
        [id, user.id, JSON.stringify({ id, collection, name, summary })],
      );
      await client.query(
        'insert into audit_log (actor_user_id, action, target_type, target_id) values ($1,$2,$3,$4)',
        [user.id, 'entity.create', 'entity', id],
      );
    });
    return c.json({ ok: true, id }, 201);
  } catch (error: any) {
    if (error?.code === '23505') return c.json({ error: 'entity id already exists' }, 409);
    return c.json({ error: 'create failed' }, 500);
  }
});

app.get('/api/v1/entities', async (c) => {
  const portal = c.req.query('portal');
  const collection = c.req.query('collection');
  const q = c.req.query('q')?.trim();
  const limit = Math.min(Math.max(Number(c.req.query('limit') ?? 50), 1), 100);
  const conditions: string[] = [];
  const values: unknown[] = [];
  if (portal) {
    values.push(portal);
    conditions.push(`portal = $${values.length}`);
  }
  if (collection) {
    values.push(collection);
    conditions.push(`collection = $${values.length}`);
  }
  if (q) {
    values.push(q);
    conditions.push(`search_vector @@ plainto_tsquery('english', $${values.length})`);
  }
  values.push(limit);
  const rows = await query(
    `select id, entity_type, portal, collection, name, summary, verification, review_state, metadata, updated_at
       from entities
      ${conditions.length ? `where ${conditions.join(' and ')}` : ''}
      order by updated_at desc, id asc
      limit $${values.length}`,
    values,
  );
  return c.json({ count: rows.length, items: rows });
});

const allowedRelations = [
  'has_api_product','has_modification','synthesised_by','uses_material','uses_equipment',
  'produced_at','manufactured_by','studied_in','targets','claimed_in','regulated_by',
  'mentions','related_molecule','has_site','has_signal','has_quality_record','has_document',
  'uses_method','has_supplier',
];

app.get('/api/v1/entities/:id/revisions', async (c) => {
  const user = await requireUser(c, ['viewer', 'editor', 'reviewer', 'admin']);
  if (user instanceof Response) return user;
  const rows = await query(
    `select r.id, r.entity_id, r.revision_no, r.change_type, r.field_name, r.old_value, r.new_value, r.note, r.created_at, u.email as changed_by
       from data_revisions r left join users u on u.id = r.changed_by
      where r.entity_id = $1 order by r.revision_no desc limit 100`,
    [c.req.param('id')],
  );
  return c.json({ count: rows.length, items: rows });
});

app.get('/api/v1/sources', async (c) => {
  const rows = await query('select id, source_key, name, url, source_type, publication_date, retrieved_date, last_verified_at, notes from evidence_sources order by name');
  return c.json({ count: rows.length, items: rows });
});

app.post('/api/v1/sources', async (c) => {
  const user = await requireUser(c, ['editor', 'reviewer', 'admin']);
  if (user instanceof Response) return user;
  const body = await c.req.json<Record<string, any>>().catch(() => ({} as Record<string, any>));
  const name = String(body.name ?? '').trim();
  const sourceType = String(body.source_type ?? '').trim();
  const allowed = ['official_regulator','official_company','scientific_publication','patent_database','clinical_trial_registry','manufacturer_document','independent_industry','secondary_reference','internal_editorial'];
  if (!name) return c.json({ error: 'name required' }, 400);
  if (!allowed.includes(sourceType)) return c.json({ error: 'invalid source_type' }, 400);
  const sourceKey = String(body.source_key ?? '').trim() || `SRC-${Date.now().toString(36).toUpperCase()}`;
  try {
    const rows = await query(
      `insert into evidence_sources (source_key, name, url, source_type, publication_date, notes)
       values ($1,$2,$3,$4,$5,$6) returning id, source_key`,
      [sourceKey, name, body.url ?? null, sourceType, body.publication_date ?? null, body.notes ?? null],
    );
    await query('insert into audit_log (actor_user_id, action, target_type, target_id) values ($1,$2,$3,$4)', [user.id, 'source.create', 'source', sourceKey]);
    return c.json({ ok: true, source: rows[0] }, 201);
  } catch (error: any) {
    if (error?.code === '23505') return c.json({ error: 'source_key already exists' }, 409);
    return c.json({ error: 'source create failed' }, 500);
  }
});

app.get('/api/v1/entities/:id/sources', async (c) => {
  const rows = await query(
    `select s.id, s.source_key, s.name, s.url, s.source_type, es.locator, es.note
       from entity_sources es join evidence_sources s on s.id = es.source_id
      where es.entity_id = $1 order by s.name`,
    [c.req.param('id')],
  );
  return c.json({ count: rows.length, items: rows });
});

app.post('/api/v1/entities/:id/sources', async (c) => {
  const user = await requireUser(c, ['editor', 'reviewer', 'admin']);
  if (user instanceof Response) return user;
  const entityId = c.req.param('id');
  const body = await c.req.json<Record<string, any>>().catch(() => ({} as Record<string, any>));
  const sourceKey = String(body.source_key ?? '').trim();
  if (!sourceKey) return c.json({ error: 'source_key required' }, 400);
  const source = await query<{ id: string }>('select id from evidence_sources where source_key = $1', [sourceKey]);
  if (!source[0]) return c.json({ error: 'source not found' }, 404);
  const locator = String(body.locator ?? '');
  try {
    await withTransaction(async (client) => {
      await client.query('insert into entity_sources (entity_id, source_id, locator, note) values ($1,$2,$3,$4)', [entityId, source[0].id, locator, body.note ?? null]);
      const revision = await client.query<{ next: number }>(
        'select coalesce(max(revision_no),0)+1 as next from data_revisions where entity_id = $1', [entityId],
      );
      await client.query(
        `insert into data_revisions (entity_id, revision_no, changed_by, change_type, field_name, new_value, note)
         values ($1,$2,$3,'update','sources',$4,'admin source link')`,
        [entityId, revision.rows[0].next, user.id, JSON.stringify({ source_key: sourceKey, locator })],
      );
      await client.query('insert into audit_log (actor_user_id, action, target_type, target_id) values ($1,$2,$3,$4)', [user.id, 'entity.source', 'entity', entityId]);
    });
    return c.json({ ok: true }, 201);
  } catch (error: any) {
    if (error?.code === '23505') return c.json({ error: 'source link already exists' }, 409);
    return c.json({ error: 'source link create failed' }, 500);
  }
});

app.get('/api/v1/duplicates', async (c) => {
  const user = await requireUser(c, ['editor', 'reviewer', 'admin']);
  if (user instanceof Response) return user;
  const name = c.req.query('name')?.trim();
  if (!name) return c.json({ error: 'name query required' }, 400);
  const rows = await query(
    `select id, name, verification, similarity(name, $1) as score
       from entities where similarity(name, $1) > 0.25 order by score desc, id limit 10`,
    [name],
  );
  return c.json({ query: name, candidates: rows });
});

app.post('/api/v1/entities/:id/relationships', async (c) => {
  const user = await requireUser(c, ['editor', 'reviewer', 'admin']);
  if (user instanceof Response) return user;
  const fromId = c.req.param('id');
  const body = await c.req.json<Record<string, any>>().catch(() => ({} as Record<string, any>));
  const toId = String(body.to_id ?? '');
  const relation = String(body.relation ?? '');
  if (!allowedRelations.includes(relation)) return c.json({ error: 'invalid relation' }, 400);
  if (!toId) return c.json({ error: 'to_id required' }, 400);
  const exists = await query('select 1 from entities where id = $1', [toId]);
  if (!exists[0]) return c.json({ error: 'target entity not found' }, 404);
  try {
    await withTransaction(async (client) => {
      await client.query(
        'insert into entity_relationships (from_id,to_id,relation,confidence,note) values ($1,$2,$3,$4,$5)',
        [fromId, toId, relation, body.confidence === 'high' ? 'high' : 'unverified', body.note ?? null],
      );
      const revision = await client.query<{ next: number }>(
        'select coalesce(max(revision_no),0)+1 as next from data_revisions where entity_id = $1', [fromId],
      );
      await client.query(
        `insert into data_revisions (entity_id, revision_no, changed_by, change_type, field_name, new_value, note)
         values ($1,$2,$3,'relationship','relationships',$4,'admin relationship')`,
        [fromId, revision.rows[0].next, user.id, JSON.stringify({ to_id: toId, relation })],
      );
      await client.query(
        'insert into audit_log (actor_user_id, action, target_type, target_id) values ($1,$2,$3,$4)',
        [user.id, 'entity.relationship', 'entity', fromId],
      );
    });
    return c.json({ ok: true }, 201);
  } catch (error: any) {
    if (error?.code === '23505') return c.json({ error: 'relationship already exists' }, 409);
    return c.json({ error: 'relationship create failed' }, 500);
  }
});

app.get('/api/v1/rfqs', async (c) => {
  const user = await requireUser(c, ['reviewer', 'admin']);
  if (user instanceof Response) return user;
  const rows = await query(
    'select id, reference, molecule_id, product_id, company_name, contact_name, contact_email, status, created_at, updated_at from rfqs order by created_at desc limit 100',
  );
  return c.json({ count: rows.length, items: rows });
});

app.patch('/api/v1/rfqs/:id', async (c) => {
  const user = await requireUser(c, ['reviewer', 'admin']);
  if (user instanceof Response) return user;
  const body = await c.req.json<Record<string, any>>().catch(() => ({} as Record<string, any>));
  const status = String(body.status ?? '');
  if (!['new','review','qualified','routed','closed','rejected','spam'].includes(status)) {
    return c.json({ error: 'invalid status' }, 400);
  }
  const rows = await query(
    'update rfqs set status = $1, updated_at = now() where id = $2 returning id, reference, status',
    [status, c.req.param('id')],
  );
  if (!rows[0]) return c.json({ error: 'not found' }, 404);
  await query('insert into audit_log (actor_user_id, action, target_type, target_id) values ($1,$2,$3,$4)', [user.id, 'rfq.status', 'rfq', c.req.param('id')]);
  return c.json({ rfq: rows[0] });
});

app.post('/api/v1/documents/:id/upload-url', async (c) => {
  const user = await requireUser(c, ['editor', 'reviewer', 'admin']);
  if (user instanceof Response) return user;
  if (!r2Configured()) return c.json({ error: 'R2 storage is not configured' }, 503);
  const id = c.req.param('id');
  const existing = await query('select entity_id, visibility from documents where entity_id = $1', [id]);
  if (!existing[0]) return c.json({ error: 'document metadata not found' }, 404);
  const body = await c.req.json<Record<string, any>>().catch(() => ({} as Record<string, any>));
  const filename = String(body.filename ?? 'document.pdf');
  const key = safeDocumentKey(id, filename);
  const uploadUrl = await presignR2('PUT', key, 600);
  await query('update documents set storage_key = $1 where entity_id = $2', [key, id]);
  await query(
    `insert into data_revisions (entity_id, revision_no, changed_by, change_type, field_name, new_value, note)
     values ($1, coalesce((select max(revision_no) from data_revisions where entity_id = $1),0)+1, $2, 'update', 'document.storage_key', $3, 'presigned upload URL issued')`,
    [id, user.id, JSON.stringify({ storage_key: key })],
  );
  await query('insert into audit_log (actor_user_id, action, target_type, target_id) values ($1,$2,$3,$4)', [user.id, 'document.upload_url', 'document', id]);
  return c.json({ ok: true, upload_url: uploadUrl, method: 'PUT', expires_in: 600, storage_key: key });
});

app.get('/api/v1/documents/:id/access', async (c) => {
  const user = await requireUser(c, ['viewer', 'editor', 'reviewer', 'admin']);
  if (user instanceof Response) return user;
  const id = c.req.param('id');
  const rows = await query<{ storage_key: string | null; visibility: string }>(
    'select storage_key, visibility from documents where entity_id = $1', [id],
  );
  if (!rows[0]) return c.json({ error: 'document not found' }, 404);
  if (rows[0].visibility === 'approved_contact' && !user.roles.some((role) => role === 'admin' || role === 'reviewer')) {
    return c.json({ error: 'approved-contact access is required' }, 403);
  }
  if (!r2Configured()) return c.json({ error: 'R2 storage is not configured' }, 503);
  if (!rows[0].storage_key) return c.json({ error: 'no uploaded file for this document' }, 409);
  const url = await presignR2('GET', rows[0].storage_key, 300);
  return c.json({ ok: true, url, expires_in: 300, visibility: rows[0].visibility });
});

app.get('/api/v1/entities/:id', async (c) => {
  const id = c.req.param('id');
  const rows = await query('select * from entities where id = $1', [id]);
  if (!rows[0]) return c.json({ error: 'not found' }, 404);
  const [identifiers, sources, relationships] = await Promise.all([
    query('select scheme, value, is_primary from entity_identifiers where entity_id = $1 order by scheme', [id]),
    query(
      `select s.name, s.url, s.source_type, es.locator, es.note
         from entity_sources es join evidence_sources s on s.id = es.source_id
        where es.entity_id = $1 order by s.name`,
      [id],
    ),
    query(
      `select r.id, r.from_id, r.to_id, r.relation, r.confidence, e.name as target_name, e.portal as target_portal, e.collection as target_collection
         from entity_relationships r left join entities e on e.id = r.to_id
        where r.from_id = $1 order by r.relation, r.to_id`,
      [id],
    ),
  ]);
  return c.json({ entity: rows[0], identifiers, sources, relationships });
});

app.patch('/api/v1/entities/:id', async (c) => {
  const user = await requireUser(c, ['editor', 'reviewer', 'admin']);
  if (user instanceof Response) return user;
  const id = c.req.param('id');
  const body = await c.req.json<Record<string, unknown>>().catch(() => ({}));
  const updates = Object.entries(body).filter(([key]) => (allowedFields as readonly string[]).includes(key));
  if (!updates.length) return c.json({ error: 'no allowed fields' }, 400);

  const existing = await query<Record<string, unknown>>('select * from entities where id = $1', [id]);
  if (!existing[0]) return c.json({ error: 'not found' }, 404);
  const oldValues = Object.fromEntries(updates.map(([key]) => [key, existing[0][key] ?? null]));

  try {
    const result = await withTransaction(async (client) => {
      const setClauses: string[] = [];
      const values: unknown[] = [];
      for (const [key, value] of updates) {
        values.push(value);
        setClauses.push(`${key} = $${values.length}`);
      }
      values.push(id);
      const updated = await client.query(
        `update entities set ${setClauses.join(', ')}, updated_at = now() where id = $${values.length} returning *`,
        values,
      );
      const revision = await client.query<{ next: number }>(
        'select coalesce(max(revision_no),0)+1 as next from data_revisions where entity_id = $1',
        [id],
      );
      await client.query(
        `insert into data_revisions (entity_id, revision_no, changed_by, change_type, field_name, old_value, new_value, note)
         values ($1,$2,$3,'update',$4,$5,$6,'admin patch')`,
        [id, revision.rows[0].next, user.id, updates.map(([key]) => key).join(','),
          JSON.stringify(oldValues), JSON.stringify(body)],
      );
      await client.query(
        'insert into audit_log (actor_user_id, action, target_type, target_id, metadata) values ($1,$2,$3,$4,$5)',
        [user.id, 'entity.update', 'entity', id, JSON.stringify({ fields: updates.map(([key]) => key) })],
      );
      return updated.rows[0];
    });
    return c.json({ entity: result });
  } catch (error) {
    return c.json({ error: 'update failed' }, 500);
  }
});

app.post('/api/v1/rfqs', async (c) => {
  const limit = checkRateLimit(`rfq:${clientIp(c)}`, 5, 60 * 60 * 1000);
  if (!limit.ok) return rateLimited(c, limit.retryAfter);
  const body = await c.req.json<Record<string, any>>().catch(() => ({} as Record<string, any>));
  const email = String(body.contact_email ?? '').trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return c.json({ error: 'valid contact_email required' }, 400);
  if (!body.molecule && !body.product && !body.item_description) return c.json({ error: 'item required' }, 400);
  if (body.website) return c.json({ ok: true }, 202); // honeypot: do not store

  const rows = await query<{ id: string; reference: string }>(
    `insert into rfqs (reference, molecule_id, product_id, required_specification, quantity_range, intended_application, destination_market, required_documents, target_delivery, company_name, contact_name, contact_email)
     values ('RFQ-' || to_char(now(),'YYYYMMDD') || '-' || substr(md5(random()::text),1,6), $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
     returning id, reference`,
    [body.molecule ?? null, body.product ?? null, body.required_specification ?? null, body.quantity_range ?? null,
      body.intended_application ?? null, body.destination_market ?? null, body.required_documents ?? null,
      body.target_delivery ?? null, body.company_name ?? null, body.contact_name ?? null, email],
  );
  await query('insert into audit_log (action, target_type, target_id) values ($1,$2,$3)', ['rfq.create', 'rfq', rows[0].id]);
  return c.json({ ok: true, id: rows[0].id, reference: rows[0].reference, status: 'new' }, 201);
});

app.onError((error, c) => {
  console.error(error);
  return c.json({ error: 'internal error' }, 500);
});

serve({ fetch: app.fetch, port: PORT });
console.log(`peptidesapi-api listening on :${PORT}`);
