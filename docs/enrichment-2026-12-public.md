# Public-data enrichment — 2026-12-17

## Scope

This round added a first public-data batch to DATA and one Chinese-source market note. It does not claim to be an exhaustive census of every peptide, supplier or product.

## New molecule records

Added 10 molecules with identity fields from PubChem (CAS, molecular formula, molecular weight, PubChem CID, InChIKey) and record-level PubChem links:

- `MOL-000007` Octreotide — CAS 83150-76-9 — PubChem CID 448601
- `MOL-000008` Goserelin — CAS 65807-02-5 — CID 5311128
- `MOL-000009` Leuprolide — CAS 53714-56-0 — CID 657181
- `MOL-000010` Triptorelin — CAS 57773-63-4 — CID 25074470
- `MOL-000011` Bivalirudin — CAS 128270-60-0 — CID 16129704
- `MOL-000012` Desmopressin — CAS 16679-58-6 — CID 5311065
- `MOL-000013` Calcitonin — CAS 9007-12-9 — CID 118984394
- `MOL-000014` Glucagon — CAS 9007-92-5 — CID 16132283
- `MOL-000015` Somatostatin — CAS 38916-34-6 — CID 16129706
- `MOL-000016` Tirzepatide — CAS 2023788-19-2 — CID 166567236

They are marked `partially_verified`: identity identifiers are supported by the PubChem record; sequence, salt form, grade, specification and regulatory status are explicitly not asserted in this enrichment. `MOL-000016` links to `TGT-000001` (GLP-1 receptor).

## New Chinese-source article

`KN-000009` / `/knowledge/china-glp1-peptide-capacity-claims/` — “China GLP-1 peptide capacity claims: what public disclosures show”.

Chinese-language sources used for discovery and context:

- Cninfo company snapshot (Sichuan Hexie Shuangma)
- ByDrug domestic peptide industry capacity overview
- Phirda GLP-1 capacity article
- Chengdu Shengnuo company website

The article treats these as company/industry claims, not independently audited facts, and explains why capacity, batch size, DMF status and GMP scope must be checked separately.

## What remains

- 55 records remain `sample`; 35 records still use only `SRC-INTERNAL`.
- Market manufacturer/supplier/site records are still predominantly sample entries.
- The platform does not claim to have collected “all” public data; a complete census would require a source-by-source ingestion project and owner-approved review.
