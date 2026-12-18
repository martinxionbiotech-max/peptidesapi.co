# Search keyword map — four portals

Date: 2026-12-18 · Scope: `site/src/data/site.ts`, `site/src/pages/index.astro`, `site/src/pages/[portal]/index.astro`

## Principle

One primary query cluster per portal; entity pages are the long-tail layer (e.g. `semaglutide CAS`, `GLP1R UniProt`, `STEP 1 NCT03548935`). Keywords are placed in the title, H1, meta description and opening copy — no doorway pages, no repeated keyword blocks.

## Portal map

| Portal | Primary query | Supporting queries | Landing page | SEO title (≤60) | H1 |
| --- | --- | --- | --- | --- | --- |
| Home | peptide API database | peptide CDMO intelligence; peptide API records | `/` | Peptide API and CDMO Intelligence — Four Connected Databases | Peptide API intelligence: four databases, one molecule identity. |
| DATA | peptide API database | peptide molecule database; peptide CAS number; peptide API list | `/data/` | DATA — Peptide Molecule & API Database (CAS/Sequence) | Peptide molecule identity, API products and regulatory records. |
| RESEARCH | peptide research database | peptide clinical trials; peptide target database; peptide publications | `/research/` | RESEARCH — Peptide Targets, Trials & Publications | Peptide research: targets, trials, publications and patents. |
| TECH | peptide manufacturing | peptide synthesis process; peptide raw materials; peptide analytical methods | `/tech/` | TECH — Peptide Manufacturing: Process, Materials, Equipment | Peptide manufacturing: how peptides are made and controlled. |
| MARKET | peptide manufacturers | peptide CDMO; peptide supplier database; peptide API sourcing | `/market/` | MARKET — Peptide Manufacturers, CDMOs & Supplier Signals | Peptide manufacturers, CDMOs and the supplier ecosystem. |

## Meta descriptions (composed length 140–155)

The portal page composes: `<total> records (<partially verified> partially verified, <sample> sample). <portal.metaDescription>`; the combined string is checked by `npm run verify`.

| Portal | metaDescription |
| --- | --- |
| DATA | Peptide molecule identity, API product records, modifications, quality attributes and regulatory records. |
| RESEARCH | Peptide research records: targets, clinical trials, publications and patents, with registry status separated. |
| TECH | Peptide manufacturing processes, raw materials, equipment and analytical methods, with qualification limits. |
| MARKET | Peptide manufacturers, CDMO sites, suppliers and procurement signals, with company categories separated. |

## Entity-level query patterns

- molecules: `{name} CAS`, `{name} molecular formula`, `{name} PubChem CID`, `{name} InChIKey`
- targets: `{gene symbol} receptor`, `{gene} UniProt`
- publications: `{title} PubMed`, `{DOI}`
- trials: `{acronym} trial NCT{ID}`
- processes / methods: `{technique} peptide`, `{technique} peptide analysis`
- materials / equipment: `{material} {process}`, `{equipment} peptide synthesis`
- manufacturers / sites / suppliers: `{company} peptide API`, `{company} CDMO`

## Notes

- Titles use `&` only when the entity-encoded length stays ≤60; the verify script measures the raw HTML (`&amp;` = 5 chars), so `&` is replaced by `and`, `/` or `,` where needed.
- Portal titles carry the portal code (DATA / RESEARCH / TECH / MARKET) so branded queries and the four-database navigation stay aligned.
- The keyword map is a targeting note, not a page generator: a new keyword gets a page only if a record or a knowledge note has real content behind it.
