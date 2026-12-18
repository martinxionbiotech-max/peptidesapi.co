import type { APIRoute } from 'astro';
import { ENTITIES } from '../../data/entities';
import { PORTALS, PORTAL_ORDER, recordPath, type PortalKey } from '../../data/site';

export function getStaticPaths() {
  return PORTAL_ORDER.map((portal) => ({ params: { portal } }));
}

export const GET: APIRoute = ({ params }) => {
  const key = params.portal as PortalKey;
  const portal = PORTALS[key];
  const records = ENTITIES.filter((entity) => entity.portal === key).map((entity) => ({
    id: entity.id,
    name: entity.name,
    collection: entity.collection,
    summary: entity.summary,
    verification: entity.verification,
    updated: entity.updated,
    href: recordPath(entity.portal, entity.collection, entity.id),
    identifiers: entity.identifiers,
    fields: entity.fields,
    related: entity.related,
    sources: entity.sources,
  }));
  const payload = {
    portal: key,
    code: portal.code,
    name: portal.name,
    description: portal.description,
    url: `${portal.key}/`,
    generated: '2026-12-18',
    count: records.length,
    records,
  };
  return new Response(JSON.stringify(payload, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
