# TECH real-data upgrade — 2026-12-18

All 16 `sample` records in the TECH portal (processes, materials, equipment, methods) were rewritten as `partially_verified` records with public source references. TECH now reads 21 records: 21 partially verified, 0 sample.

## Sources used

| Key | Source | Used for |
| --- | --- | --- |
| EMA guideline | `EMA/CHMP/CVMP/QWP/367182/2025`, Guideline on the Development and Manufacture of Synthetic Peptides (adopted 4 Dec 2025, effective 1 Jun 2026) | SPPS/LPPS, purification, lyophilisation, amino-acid starting materials, resin attributes, characterisation table (MS, LC-MS/MS, amino acid analysis), residual solvents |
| ICH Q7 | GMP guide for active pharmaceutical ingredients | equipment qualification/calibration, GMP reference |
| ICH Q3C(R9) | Guideline for residual solvents (EMA Step 5 version) | residual-solvent thresholds (with EMA guideline) |
| PubChem CID 93124 | Fmoc-Gly-OH record | representative identity for the Fmoc-protected amino-acid class (CAS 29022-11-5, C17H15NO4, 297.30 g/mol) |
| PubMed 22594250 | UPLC: a preeminent technique in pharmaceutical analysis (review) | UPLC definition / principle |
| PubMed 23244286 | UHPLC for the separation of proteins and peptides (review) | UHPLC peptide separation |

## Record-by-record

| ID | Record | New source(s) | Key sourced statements |
| --- | --- | --- | --- |
| PROC-000001 | Solid-phase peptide synthesis (SPPS) | EMA guideline, ICH Q7 | repeated cycles of deprotection, washing, coupling and capping; critical steps; Kaiser test; resin quality attributes |
| PROC-000002 | Liquid-phase peptide synthesis (LPPS) | EMA guideline, ICH Q7 | hybrid SPPS + fragment condensation routes; solution-phase synthesis follows the Guideline on the Chemistry of Active Substances |
| PROC-000003 | Preparative reverse-phase HPLC purification | EMA guideline, ICH Q7 | chromatographic purification is general practice; fraction pooling and side-fraction repurification |
| PROC-000004 | Lyophilisation | EMA guideline, ICH Q7 | lyophilisation is common practice; alternative isolation methods (precipitation, crystallisation, spray drying) |
| MAT-000001 | Fmoc-protected amino acids | PubChem CID 93124, EMA guideline | protected L-amino acid derivatives as starting materials; quality attributes; typical related impurities; Fmoc-Gly-OH representative identity |
| MAT-000002 | Wang resin | EMA guideline, ICH Q7 | resin is a key SPPS component; quality attributes include appearance, identification, swelling volume, mesh size, loading; unloaded resin is not a starting material |
| MAT-000006 | C18 silica | EMA guideline | chromatographic materials must be listed and specified (identity, purity and/or assay) |
| EQP-000001 | Solid-phase peptide synthesizer | ICH Q7, EMA guideline | equipment used within qualified operating range; critical equipment calibrated |
| EQP-000002 | Preparative HPLC system | ICH Q7, EMA guideline | same qualification expectation |
| EQP-000003 | Lyophilizer | EMA guideline, ICH Q7 | lyophilisation common practice; qualification expectation |
| EQP-000004 | LC-MS system | EMA guideline, ICH Q7 | MS for structure elucidation; molecular mass by MS/LC-MS; sequence by LC-MS/MS |
| MET-000001 | Reversed-phase HPLC (RP-HPLC) | EMA guideline, ICH Q7 | chromatographic purification general practice; purity/related substances specification tests |
| MET-000002 | LC-MS | EMA guideline | characterisation table: molecular mass (MS, LC-MS), sequence confirmation (LC-MS/MS) |
| MET-000003 | UPLC | PubMed 22594250, 23244286 | sub-2 µm particles and higher pressure; UHPLC protein/peptide separation review |
| MET-000004 | Amino acid analysis | EMA guideline | Ph. Eur. 2.2.56 amino acid analysis complements characterisation; amino acid composition |
| MET-000005 | Residual solvent analysis (GC) | EMA guideline, ICH Q3C(R9) | residual solvents comply with ICH Q3C thresholds; residual solvents are a specification item |

## What the records deliberately do not claim

- No vendor, model, capacity, shelf area or column dimension (equipment records say “not asserted”).
- No process parameter values, cycle times or specification limits.
- No supplier qualification or site GMP status.
- Fmoc-Gly-OH is labelled as a representative member of a class-level record, not the identity of every Fmoc-protected amino acid.

## Counts after the change

- Site: 263 HTML pages, 228 indexable, 228 sitemap URLs, 35 noindex (34 sample + `/admin/`).
- Portals: DATA 128 (108 partially verified, 20 sample); RESEARCH 51 (47/4); TECH 21 (21/0); MARKET 10 (0/10).
- Verification: 176 partially verified, 34 sample, 0 unverified, 0 verified (plus 11 editorial knowledge notes).

## Files

- `site/src/data/entities.ts` — 16 record blocks rewritten; SOURCES gains `ichQ3C`, `uplcReview`, `uhplcPeptides`.
- `docs/audit-2026-12-18-checklist.md` — counts and open-items updated.
