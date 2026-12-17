# Development Roadmap — peptidesapi.co

## Status legend

`[x]` delivered in this repository; `[ ]` not yet delivered or requires production credentials/data.

## Phase 1 — Foundation (current)

- [x] Repository layout, architecture, schema, taxonomy and design documents.
- [x] Shared public Astro application and host-based routing configuration for four portals.
- [x] Root homepage and four portal homepages with distinct visual accents.
- [x] Sample records across DATA, RESEARCH, TECH and MARKET with cross-database relationships.
- [x] Public global search index and search page.
- [x] PostgreSQL migration covering entities, evidence, revisions, auth, documents and RFQs.
- [x] Deterministic sample seed data.
- [x] API skeleton: health, login/logout/me, public record reads, admin entity update, revision logging.
- [x] Original SVG diagrams and visual asset registry.
- [x] Build, link, JSON-LD and schema verification scripts.
- [ ] Production deployment with owner-authorised DNS, managed PostgreSQL and R2.
- [ ] Replacing sample records with reviewed public records.

## Phase 2 — DATA

- [ ] Molecule records with validated PubChem/ChEMBL identifiers.
- [ ] API product and specification records.
- [ ] Modification records.
- [ ] Manufacturer/site relations with scope.
- [~] Quality and regulatory record ingestion with human review (sample quality metadata added; review workflow still pending).
- [~] Document metadata and visibility model (sample metadata added; upload/R2 still pending).
- [~] Document upload and R2 permissions (presigned PUT/GET endpoints implemented behind env vars; live bucket credentials still required).
- [x] Generic draft entity create/edit and revision logging (Phase 1/2 bridge).
- [ ] Admin CRUD for molecules, products and sources.

## Phase 3 — TECH

- [ ] SPPS/LPPS/hybrid/recombinant process records with CPP/CQA fields.
- [ ] Raw material identity vs qualification records.
- [ ] Equipment catalogue.
- [~] Purification/analytical method records (five sample method records added; validation pending).
- [ ] Process flow SVG generation from structured process data.
- [ ] Process-to-material/equipment relationship views.

## Phase 4 — RESEARCH

- [ ] Target/mechanism database with UniProt identifiers.
- [ ] Clinical trial registry integration.
- [ ] PubMed/Crossref/Europe PMC publication metadata.
- [ ] Patent records with jurisdiction and legal-status caveats.
- [ ] Research relationship graph views.

## Phase 5 — MARKET

- [~] Manufacturer and supplier directory with verification state (sample suppliers added; verification pending).
- [ ] Public procurement signal records with source dates.
- [ ] Market and regulatory intelligence notes.
- [~] RFQ qualification, spam protection, admin review and CRM status (API endpoints and admin queue present; routing/CRM still pending).
- [~] Approved-contact document access (visibility check and signed URL route implemented; contact approval records pending).

## Phase 6 — Intelligence and automation

- [ ] Agent-assisted source discovery and structured extraction.
- [~] Duplicate detection with human merge approval (trigram candidate API added; merge workflow still pending).
- [ ] Automated freshness checks and broken-source alerts.
- [ ] SEO/content quality audit pipeline.
- [ ] Cross-database recommendations.

## Release gates

1. `npm run build` and `npm run verify` pass.
2. No record is published with unverified regulatory, GMP, batch, patent or supplier claims.
3. All public pages have title/description/canonical/H1; JSON-LD parses.
4. Search results link to existing records; no orphan record pages.
5. Admin mutations are audited; restricted documents are not publicly addressable.
6. A clean clone can install, build and run the documented checks.
