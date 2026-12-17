# QA Report — peptidesapi.co Phase 1

Date: 2026-12-15  
Build: Astro 7.4.14 / Node 22 / PostgreSQL 16.16 / Hono API

## Public site

`cd site && npm run build && npm run verify`

```json
{
  "htmlPages": 263,
  "indexable": 212,
  "sitemapUrls": 212,
  "searchRecords": 221,
  "forms": 4,
  "noindexCount": 51,
  "errors": []
}
```

Checked:

- 263 HTML pages built (plus 404); 210 record pages with stable IDs; 11 knowledge articles + hub; 7 legal pages; methodology, company-verification, editorial policy, conflict-of-interest and corrections pages.
- 0 title > 60 characters; 0 description outside 140–155 characters; no duplicate titles/descriptions.
- One H1 per page; canonical present on every indexable page.
- JSON-LD parses on every page.
- 0 broken internal links or missing referenced SVG assets.
- 212 sitemap URLs match 212 indexable pages; 50 sample entity pages are noindex and excluded from sitemap; `/admin/` is `noindex` and excluded; `/404/` is a noindex error page outside the sitemap.
- Global search index contains 221 entries (210 records + 11 knowledge notes); the public RFQ form posts to `/api/v1/rfqs`.
- Browser check: 0 horizontal page overflow at 1280px on `/`, `/tech/`, `/data/molecules/MOL-000005/`; 0 overflow at 390px on `/`, `/data/`, `/tech/`, `/data/molecules/MOL-000005/`, `/search/`, `/admin/` and all new trust pages.
- Collection indexes now include per-collection guides; content depth medians increased across DATA/TECH/RESEARCH/MARKET.
- Search page at 390px returns 6 result rows for `semaglutide` with no overflow.
- No CJK characters in the English public HTML build.
- Admin UI tested against local API on `http://localhost:4321/admin/`: login succeeded, 45 records loaded for user `admin@peptidesapi.co`, creating `MOL-000099` returned "Created" and editing its name returned "Saved" with a revision/audit entry; the test record was removed afterwards.

## Database

`psql -v ON_ERROR_STOP=1 -f database/migrations/0001_init.sql` on PostgreSQL 16.16:

- 46 tables created.
- Migration completed without errors on a fresh database.
- `database/seed.sql` completed: 210 entities, 224 relationships, 112 molecule rows, 43 target rows, 6 API product rows, 5 analytical methods, 3 suppliers, 3 sites, 3 quality records, 2 document metadata rows, 3 publications and 4 clinical trials.

## API

Tested against local PostgreSQL with a temporary local role (not committed):

- `GET /api/v1/health` → 200 `{ ok: true, service: "peptidesapi-api", version: "0.1.0" }`.
- `POST /api/v1/auth/login` with test admin → 200 + HttpOnly `peptides_session` cookie.
- `GET /api/v1/auth/me` → admin user and roles.
- `GET /api/v1/entities?portal=data` → records returned.
- `PATCH /api/v1/entities/MOL-000001` without cookie → 401.
- `PATCH /api/v1/entities/MOL-000001` with admin cookie → 200; `data_revisions` row created.
- `POST /api/v1/entities` with admin cookie → 201 for a test draft; duplicate ID → 409; `data_revisions` row with `change_type=create` written.
- `GET /api/v1/duplicates?name=Semaglutide` returns ranked candidates and never merges automatically.
- `GET /api/v1/entities/:id/revisions`, `GET /api/v1/entities/:id/sources` and `POST /api/v1/entities/:id/sources` return authenticated data; a source link produces a revision and audit entry.
- RFQ smoke test: public create returns 201 with `id` and reference; admin `PATCH` changes status to `review`; admin queue is available at `/admin/`.
- R2 abstraction smoke test (dummy credentials): `POST /api/v1/documents/DOC-000001/upload-url` returned a signed PUT URL and `GET .../access` returned a signed GET URL; both require R2 env variables in production.
- Admin page now includes source-link, relationship, duplicate-check, new-source and document-upload controls; creating a document entity also creates its `documents` metadata row.
- `POST /api/v1/sources` smoke test returned 201 and was visible in `GET /api/v1/sources`; test source removed afterward.
- Login limiter smoke test: 10 attempts returned 401 and the 11th returned 429 with `Retry-After`; cross-origin cookie mutation returned 403.
- Knowledge sidecars: 8 `index.md` files generated; 8 articles have `FAQPage` and `In our view` sections.
- `npx tsc --noEmit` passes for the API.

## Known limitations / not yet production

- Sample records are not verified commercial/regulatory facts.
- No live DNS, managed PostgreSQL, R2 bucket or production secrets configured.
- Admin page requires `PUBLIC_API_URL` to point at the deployed API; local preview without that variable shows a sign-in form that cannot reach the API.
- Document upload/visibility UI, source/relationship forms and duplicate candidate checks are implemented; live R2 credentials, rate limiting and full merge approval remain production/Phase 6 work.
- Subdomain host rewrite is implemented in `site/functions/_middleware.js`; production custom-domain binding must be tested after deployment.
