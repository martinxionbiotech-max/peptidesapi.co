# Project Log — peptidesapi.co

## 2026-12-15 — Phase 1 foundation

- Initialized the repository from the master development brief; no previous site/database assumed.
- Created the ten required design, architecture, taxonomy, SEO, security, roadmap and deployment documents.
- Built the Astro 7 public foundation with 68 HTML pages: root, four portal homepages, 13 collection indexes, 45 record pages, search, about, sources, contact and internal admin.
- Added 45 sample entities with stable IDs, verification states, source references and cross-database relationships.
- Added original SVG diagram and illustration assets; no stock photography or fabricated molecular structures.
- Created PostgreSQL migration `0001_init.sql` (46 tables) and `seed.sql` (45 entities, 103 relationships, core satellite rows).
- Verified migration and seed against PostgreSQL 16.
- Built Hono/TypeScript API with scrypt password hashing, opaque session cookies, entity reads, admin PATCH with revision/audit logging, RFQ intake and health check.
- Verified API health, login/me, entity read, unauthenticated 401 and authenticated PATCH against a local PostgreSQL database.
- Added `site/scripts/verify.mjs`; current result after the Phase 2 DATA slice: 263 pages, 212 indexable, 212 sitemap URLs, 221 search records, 4 forms, 0 errors (plus 404.html).
- Added eight editorial knowledge notes (KN-000001–KN-000008) across the four portals, with Article schema, source lists, related-record links and an index at `/knowledge/`; article pages contain roughly 415–565 words of body content.
- Continued with Phase 2 admin slice: `POST /api/v1/entities` creates a draft record; admin UI can edit name/summary/status/review state and create drafts. Tested create 201, duplicate ID 409, and create revision row.
- Added Phase 2 DATA records: three sample quality specification records and two document-metadata records; added `quality`/`documents` collections and migration 0002.
- Added TECH analytical methods (5) and MARKET suppliers (3); migration 0003; duplicate search, revision, relationship and RFQ-review API endpoints; migration 0004.
- Added real registry/publication records TRIAL-000003 (SELECT), TRIAL-000004 (SUSTAIN-6) and PUB-000003 (STEP 1 publication) from ClinicalTrials.gov and PubMed metadata.
- Added three sample manufacturing sites linked to manufacturer records.
- Added legal/trust suite, 404, OG/logo assets, automatic BreadcrumbList, FAQPage and stance sections, record-level source links, and 8 knowledge markdown sidecars; added API rate limiting and origin checks.
- No DNS, deployments, credentials or production data were changed.

## 2026-12-18 — checklist review and TECH real-data upgrade

- Reviewed the Phase 1 checklist: company-verification sources, portal counts, sitemap/noindex, RFQ API (local run), sample pages; results in `docs/audit-2026-12-18-checklist.md`.
- Homepage and portal titles/H1/meta descriptions rebuilt around the four keyword clusters; `docs/keyword-map.md`.
- Relationship hygiene: 39 molecules linked, 67 ID-only labels fixed, 12 cross-portal links added, edges 272 → 364; schema is entity-type specific; identifier rows carry field-level source links.
- Added dataset.json, four portal export.json files, 210 record markdown alternates, AI-crawler robots policy, knowledge clusters and RFQ prefill links.
- Rewrote all 16 sample TECH records as partially_verified with EMA guideline, ICH Q7, ICH Q3C(R9), PubChem and PubMed sources (`docs/tech-real-data-2026-12-18.md`); TECH 21/21 partially verified.
- Verify: 263 pages, 228 indexable, 228 sitemap URLs, 35 noindex, 221 search records, 0 errors.
