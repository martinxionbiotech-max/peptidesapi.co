# Database Schema — peptidesapi.co

## 1. Database strategy

- Engine: PostgreSQL 16.
- Canonical migration: `database/migrations/0001_init.sql`.
- Seed: `database/seed.sql` (sample records clearly marked `sample`).
- Public reads are exported to static JSON for the Phase 1 Astro build; production writes go through the API.
- All timestamps are `timestamptz`; all public IDs are stable business keys used in URLs. `uuid` internal keys are available for portable migrations but public URLs use the prefixed ID.
- Controlled vocabularies are stored in lookup tables or checked constraints, never free-text enums in page templates.

## 2. Core table groups

### 2.1 Identity and taxonomy

| Table | Purpose | Key fields |
|---|---|---|
| `entities` | Master row for every public record | `id`, `entity_type`, `portal`, `slug`, `name`, `summary`, `verification`, `review_state`, `published_at`, `updated_at` |
| `entity_identifiers` | CAS, CID, DOI, NCT, patent, internal codes | `entity_id`, `scheme`, `value`, `is_primary`, unique `(scheme, value)` |
| `taxonomy_terms` | Controlled terms and hierarchy | `id`, `scheme`, `code`, `label`, `parent_id`, `description` |
| `entity_taxonomy` | Entity ↔ taxonomy | `entity_id`, `term_id`, `role` |
| `entity_relationships` | Cross-database links | `from_id`, `to_id`, `relation`, `note`, `confidence`, `source_id` |
| `entity_aliases` | Synonyms and former names | `entity_id`, `alias`, `language`, `is_searchable` |

`entities.id` uses the prefix contract: `MOL-`, `API-`, `MOD-`, `PROC-`, `MAT-`, `EQP-`, `MFR-`, `SITE-`, `DOC-`, `REG-`, `TGT-`, `PUB-`, `TRIAL-`, `PAT-`, `DEMAND-`, `RFQ-`.

### 2.2 DATA

| Table | Purpose |
|---|---|
| `molecules` | Chemical identity, sequence, formula, molecular weight, class, structure references |
| `molecule_modifications` | Acetylation, amidation, lipidation, cyclisation, PEGylation, etc. |
| `api_products` | Commercial API/product records linked to one molecule |
| `product_specifications` | Grade, salt form, purity specification, packaging, documentation |
| `quality_records` | Identity, assay, purity, related substances, water, solvents, endotoxin, bioburden, stability |
| `batches` | Lot-level records; only actual reported results are allowed here |
| `regulatory_records` | Authority, jurisdiction, category, status, reference URL, scope |
| `documents` | COA, chromatograms, SDS, specifications, audit documents; visibility controlled |
| `manufacturing_sites` | Site-level GMP/regulatory scope; does not inherit to all products |

### 2.3 RESEARCH

| Table | Purpose |
|---|---|
| `targets` | Protein/gene target, function, identifiers |
| `publications` | PubMed/Crossref/Europe PMC metadata and DOI/PMID |
| `clinical_trials` | Registry ID, sponsor, indication, phase, status, countries, endpoints |
| `patents` | Patent number, applicant, jurisdiction, dates, legal status only when verified |
| `research_links` | Molecule ↔ target / publication / trial / patent relationships |

### 2.4 TECH

| Table | Purpose |
|---|---|
| `manufacturing_processes` | SPPS, LPPS, hybrid, recombinant, purification, lyophilisation |
| `process_stages` | Ordered stages, CPPs and CQAs for a process |
| `materials` | Amino acid derivatives, resins, reagents, solvents, purification and formulation materials |
| `material_identifiers` | CAS and supplier codes |
| `material_qualifications` | Identity vs qualification for a specific process/site (separate table by design) |
| `equipment` | Synthesizers, HPLC, lyophilisers, LC-MS and supporting systems |
| `analytical_methods` | RP-HPLC, LC-MS, UPLC, amino-acid analysis, water, residual solvents |

### 2.5 MARKET

| Table | Purpose |
|---|---|
| `manufacturers` | API manufacturers, CDMOs, raw-material/equipment/analytical providers |
| `suppliers` | Supplier/distributor/agent roles, explicitly distinguished from manufacturers |
| `procurement_records` | Publicly announced demand, direct inquiry or inferred opportunity |
| `market_signals` | Capacity, investment, launches, partnerships with source date |
| `rfqs` | Qualified B2B inquiries and admin review status |
| `rfq_items` | Molecule/product/specification/quantity/application/document requirements |

### 2.6 Evidence, workflow and security

| Table | Purpose |
|---|---|
| `evidence_sources` | Source name, URL, type, publication date, retrieval date, last verification |
| `entity_sources` | Entity ↔ source with page/section/notes |
| `data_revisions` | Append-only revision log for high-risk fields and publishing |
| `users`, `roles`, `permissions`, `role_permissions`, `sessions` | RBAC and admin authentication |
| `content_pages` | Editorial pages and review state |
| `media_assets` | SVG/raster asset registry with licence and alt text |
| `audit_log` | Login, publish, edit, document access and export events |
| `backup_runs` | Restore-test records (operations table) |

## 3. Important constraints

- `api_products.molecule_id` references `entities.id` and must point to a `MOL-` record.
- `batches.product_id` references an `API-` record. A batch result cannot exist without a batch identifier and test date.
- `product_specifications` and `quality_records` are different tables. A specification is not a batch COA.
- `regulatory_records` must include `authority`, `jurisdiction`, `status`, `reference_url`, `verified_at` and `scope`. A DMF filing is stored as a filing, never as an approval.
- `clinical_trials` stores registry status per indication/sponsor; it is not evidence of efficacy or approval.
- `patents.legal_status` is nullable; a publication record alone is not an enforceable patent conclusion.
- `documents.visibility` is one of `public`, `registered`, `approved_contact`, `internal`; the API checks it before signing a URL.
- `procurement_records.kind` is one of `public_demand`, `direct_inquiry`, `inferred_opportunity`; inferred entries can never be labelled as purchase orders.
- `data_revisions` is append-only; application users have no update/delete grant in production.
- `rfqs` contains personal contact data; public pages never select these rows.

## 4. Indexes

- `entities(entity_type, portal, verification)` for portal indexes.
- `entities(published_at desc)` and `entities(updated_at desc)` for update feeds.
- GIN full-text index on `entities.search_document` (generated from name, aliases, identifiers and summary).
- `entity_identifiers(scheme, value)` unique for exact identifier resolution.
- `entity_relationships(from_id, relation)` and `(to_id, relation)`.
- `materials(category)` and `material_qualifications(material_id, process_id, site_id)`.
- `evidence_sources(source_type)` and `entity_sources(entity_id)`.
- `rfqs(status, created_at desc)`.

## 5. Migration and seed policy

1. Never edit an applied migration in production; add a new numbered migration.
2. Seed records use `verification = 'sample'` and `review_state = 'draft'` until an owner/reviewer replaces them.
3. Formula, CAS, sequence, CID and DOI values are unique identity claims. If a value is not verified, leave it `NULL` rather than guessing.
4. The seed SQL is deterministic and safe to re-run in an empty development database after `TRUNCATE` only by explicit command.
5. Production backups must be tested by restoring into a separate database; see `DEPLOYMENT_GUIDE.md`.

## 6. Table count and Phase 1 status

The canonical migration contains the 30+ tables required by the brief (identity, DATA, RESEARCH, TECH, MARKET, evidence, workflow and security). The public Phase 1 site reads typed sample data from `site/src/data/entities.ts`; the same records are represented in `database/seed.sql` for the API and admin workflow. The production API is not connected to a live hosted database in this repository.
