# Project Tasks — peptidesapi.co

## Phase 1 — Foundation

- [x] Architecture audit and repository initialization.
- [x] `SYSTEM_ARCHITECTURE.md`
- [x] `DATABASE_SCHEMA.md`
- [x] `ENTITY_RELATIONSHIPS.md`
- [x] `TAXONOMY.md`
- [x] `DESIGN_SYSTEM.md`
- [x] `VISUAL_ASSET_GUIDELINES.md`
- [x] `SEO_STRATEGY.md`
- [x] `SECURITY_MODEL.md`
- [x] `DEVELOPMENT_ROADMAP.md`
- [x] `DEPLOYMENT_GUIDE.md`
- [x] Root Astro homepage with four portal entry points.
- [x] Four portal homepages and collection indexes.
- [x] Entity detail pages with cross-database relationships.
- [x] Global search index and search page.
- [x] 210 records across DATA, RESEARCH, TECH and MARKET (including quality/document metadata, analytical methods, suppliers and additional trial/publication records).
- [x] Eleven source-linked editorial knowledge notes with a `/knowledge/` hub.
- [x] Original SVG diagrams and illustrations.
- [x] PostgreSQL migration (46 tables) and deterministic sample seed.
- [x] Hono API skeleton: health, login/logout/me, entity reads, admin patch, revisions, RFQs.
- [x] Admin page for authenticated record status/review changes.
- [x] Admin create draft endpoint and name/summary editing (`POST /api/v1/entities` + PATCH).
- [x] Build and verification scripts.
- [~] Production DNS, managed PostgreSQL, R2 bucket and secrets (requires owner authorization).
- [x] Legal/trust suite: privacy, terms, cookies, accessibility, disclaimer, compliance, declarations.
- [x] 404 page, default OG image, Organization logo, automatic BreadcrumbList and complete llms.txt coverage.
- [ ] Replace sample records with reviewed public records.

## Next phase (Phase 2 — DATA)

- [ ] Expand reviewed molecule records and link validated PubChem/ChEMBL identifiers.
- [~] Add product/specification and quality record admin CRUD (generic create/patch + metadata JSON edit + source/relationship API; no hard delete).
- [~] Add document metadata/visibility fields; admin presigned upload flow is implemented, live R2 bucket credentials are still required.
- [~] Add source ingestion and duplicate detection workflow (source-link API and trigram candidate API; merge approval pending).
- [ ] Split sitemaps by portal once record count grows.
