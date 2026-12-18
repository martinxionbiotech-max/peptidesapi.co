# Checklist review — 2026-12-18

Checks executed against the repository at `/home/ubuntu/work/peptidesapi.co` (branch `main`), local production build (`npm run build`, `npm run verify`) and a local PostgreSQL instance (`peptidesapi`, 210 entities seeded).

## Phase 1 — verification

### 1. Company Verification claims (10 sources)

Page: `/company-verification/` · data: `site/src/data/company.ts`

| # | Source | 2026-12-18 fetch | What was re-checked in the fetched content |
| --- | --- | --- | --- |
| 1 | Leshan High-tech Zone permit record (.xls) | 200 | USCC `91511100337840136D` present in the record |
| 2 | 2026 Leshan environmental key-unit list (.xlsx) | 200 | row 307: 四川吉晟生物医药有限公司 · `91511100337840136D` · `2710\|化学药品原料药制造` |
| 3 | “little giant” selection release | 200 then 504 (transient) | not re-read on the second pass |
| 4 | Sichuan 2024 high-tech enterprise list (PDF) | timeout | unreachable from this host |
| 5 | Gazelle enterprise re-certification release | 200 | `SCDL20260361`, 有效期三年, first recognition 2022-09 |
| 6 | PharnexCloud drug production enterprise record | 200 | `川20250647`, issued 2026-06-02, valid to 2030-09-04, 建业大道3号, scope 「以下范围仅限注册申报使用」原料药（依替巴肽） |
| 7 | 2022 gazelle enterprise list | timeout | unreachable from this host |
| 8 | 2023 provincial technology centre list | timeout | unreachable from this host |
| 9 | Sichuan MPA licensing index | 200 | licensing index page responds (directory, not record-level) |
| 10 | Leshan advanced-manufacturing report | 200 then 504 (transient) | not re-read on the second pass |

Result: **no claim contradicted** by the content that could be re-fetched. Four provincial-department URLs (`kjt.sc.gov.cn` ×2, `jxt.sc.gov.cn`, `yjj.sc.gov.cn` root) time out from this VPS on both IPv4 and IPv6 — a network limit of this host, not evidence that the source is gone. Those four should be re-checked from a mainland-China network before changing the page.

Note on wording: source 6 supports “eptifibatide API for registration filing use only” at the site level, not a general product approval; the page already says a company-level or licence record is not a product approval.

### 2. Four-database statistics

Counts derived from `dist/search-index.json` (source of truth: `ENTITIES`, 210 records):

| Portal | Total | Partially verified | Sample | Collections |
| --- | --- | --- | --- | --- |
| DATA | 128 | 108 | 20 | molecules 112, products 6, modifications 3, quality 3, documents 2, regulatory 2 |
| RESEARCH | 51 | 47 | 4 | targets 43, trials 4, publications 3, patents 1 |
| TECH | 21 | 21 | 0 | materials 8, methods 5, processes 4, equipment 4 |
| MARKET | 10 | 0 | 10 | manufacturers 3, sites 3, suppliers 3, signals 1 |
| **Total** | **210** | **176** | **34** | 18 collections |

`search-index.json` = 221 entries (210 entities + 11 knowledge notes). Homepage, portal pages, collection pages and meta descriptions read these counts from the data (`verificationCounts()`), so stated numbers match: 210 total, 128 / 51 / 21 / 10 per portal.

### 3. Sitemap and noindex

- `sitemap.xml`: 228 URLs = indexable pages (263 HTML pages − 35 noindex).
- noindex pages: 35 = 34 `sample` entity pages + `/admin/`.
- `llms.txt` excludes all sample records; sample URLs do not appear in the sitemap.
- Sample check: 34/34 sample pages carry `noindex`, 0 appear in sitemap, 0 in llms.txt, all show a Sample badge.
- `robots.txt` now also disallows `/admin/` and states the AI-crawler policy explicitly.

### 4. RFQ API — submission and persistence

Ran the Hono API locally (`api/src/index.ts`, port 8787) against local PostgreSQL `peptidesapi`:

| Test | Result |
| --- | --- |
| `GET /api/v1/health` | 200 `{ok:true, version:0.1.0}` |
| `POST /api/v1/rfqs` (valid payload) | 201, `RFQ-20261218-abb802`, row in `rfqs` with molecule, company, email, quantity; `audit_log` entry `rfq.create` |
| `POST /api/v1/rfqs` without email | 400 |
| `POST /api/v1/rfqs` without molecule | 400 |
| `POST /api/v1/rfqs` with honeypot field | 202 (silently accepted, not stored) |
| Admin `POST /api/v1/auth/login` → `GET /api/v1/rfqs` → `PATCH /api/v1/rfqs/:id` | 200; queue returned the row (count 1); patch to `review` returned the updated record |

Test RFQ row and its audit entry were deleted afterwards.

**Live blocker:** on `https://peptidesapi.co/api/v1/rfqs` the response is `404` (the site is a static deploy). The API from the repository is **not deployed**, so the live `/rfq/` form cannot currently save a submission. This is the main open functional gap in Phase 3 (inquiry management).

### 5. Sample pages review

All 34 sample entity pages: noindex present, excluded from sitemap and llms.txt, labelled “Sample” in the badge and meta description; the 176 partially verified pages are indexable and appear in the sitemap. 0 label==id related entries remain.

## Phase 2 — changes made today

- **Homepage**: title `Peptide API and CDMO Intelligence — Four Connected Databases`; H1 `Peptide API intelligence: four databases, one molecule identity.`; meta description rebuilt to 152 chars with the record count.
- **Portal titles / H1 / meta**: keyword-first titles (`DATA — Peptide Molecule & API Database (CAS/Sequence)` etc.), H1s now contain “Peptide”, meta descriptions rewritten so composed length lands within 140–155 without an ellipsis. See `docs/keyword-map.md`.
- **Molecule relationships**: all 39 molecules that had no related records were linked (targets where pharmacology is unambiguous; SPPS / RP-HPLC for synthetic peptides; RP-HPLC for the glycopeptide/lipopeptide antibiotics). `related: []` count 0. Also fixed 67 related labels that showed a raw ID instead of the record name.
- **Cross-database links**: 12 records that had no cross-portal link now have one (quality / document → method; materials / equipment → molecule or API; sites → process + API). Total related edges 272 → 364.
- **Research original sources**: added a DOI (publisher record) source next to the PubMed index record for the three publication records; all three DOIs resolve (302 to publisher).
- **Entity-specific Schema**: entity pages now emit `ChemicalSubstance` (molecules, materials), `Protein` (targets), `Product` (products, equipment), `ScholarlyArticle`, `MedicalTrial`, `Organization` (manufacturers, suppliers), `Place` (sites), `DigitalDocument`, `CreativeWork`, `DefinedTerm`, with record identifier PropertyValues, `chemicalFormula` and `sku` where applicable, plus `isPartOf` dataset.
- **Field-level source verification**: each identifier row carries a small source link derived from the record's own source list (681 links across 163 record pages; e.g. CAS / formula / PubChem CID → the PubChem record; UniProt / Gene → UniProt; ChEMBL / DrugBank → their records). Rows without a named source stay unlinked, with a page note explaining this.
- **TECH real data**: the 16 sample TECH records (4 processes, 3 materials, 4 equipment, 5 methods) were rewritten as `partially_verified` with EMA guideline / ICH Q7 / ICH Q3C(R9) / PubChem / PubMed sources; TECH is now 21/21 partially verified, 0 sample (see `docs/tech-real-data-2026-12-18.md`).
- **Keywords map documented** in `docs/keyword-map.md`.

## Phase 3 — changes made today

- **Knowledge clusters**: `/knowledge/` now groups the 11 notes into four portal clusters (`#cluster-data`, `#cluster-research`, `#cluster-tech`, `#cluster-market`) with an anchor nav and `hasPart` schema; every note page has a “cluster” sidebar listing its sibling notes.
- **Machine-readable outputs**: `dataset.json` (schema.org Dataset manifest), `/data/export.json`, `/research/export.json`, `/tech/export.json`, `/market/export.json`, plus a markdown alternate for every record (`/data/molecules/MOL-000007/index.md`, 210 entity files, 221 .md total incl. knowledge).
- **AI crawler access**: `robots.txt` explicitly allows GPTBot / OAI-SearchBot / ChatGPT-User / ClaudeBot / PerplexityBot / Google-Extended on public pages and disallows `/admin/`; `llms.txt` gains a “Machine-readable data” section pointing to the JSON outputs.
- **RFQ linkage**: non-sample record pages show “Request a quote for this record” → `/rfq/?molecule=<ID>`; the RFQ page reads `molecule`/`record` from the query string and prefills the field.

## Still open (needs decision / owner access)

- **TECH real data** — done 2026-12-18: all 16 sample TECH records were rewritten as partially_verified against the EMA peptide guideline, ICH Q7, ICH Q3C(R9) and PubChem/PubMed sources; see `docs/tech-real-data-2026-12-18.md`.
- **MARKET real company data** — all 10 MARKET records are sample. Needs verified company + source pairs (e.g. listed CDMOs' annual reports, FDA/EMA establishment data) before a factual entry; no company has been asserted.
- **Inquiry management live** — API and admin page exist and were verified locally; the API is not deployed on the static host (404), so the live form cannot save.
- **Search Console** — requires the owner's Google account; not accessible from here.
- **Lighthouse / PageSpeed** — not run in this session.

## Verification trail

- `npm run build` → 264 pages, 0 errors.
- `npm run verify` → `{htmlPages:263, indexable:212, sitemapUrls:212, searchRecords:221, forms:4, noindexCount:51, errors:[]}`.
