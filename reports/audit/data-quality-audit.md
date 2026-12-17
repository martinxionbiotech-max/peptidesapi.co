# Data quality audit — peptidesapi.co

## Current counts

- Entities: 210
- Relationships: 224
- Molecule rows: 112
- Target rows: 43
- Knowledge notes: 11
- Search index: 221 entries (210 entities + 11 knowledge notes)

## Verification states

| State | Count |
|---|---:|
| `sample` | 55 |
| `partially_verified` | 155 |
| `verified` | 0 |

35 records use only `SRC-INTERNAL`:

documents 2, equipment 4, manufacturers 3, materials 8, modifications 3, patents 1, processes 1, products 6, signals 1, sites 3, suppliers 3.

## Duplicate / identifier check

After the audit, duplicate checks found:

- CAS duplicates: 0
- PubChem CID duplicates: 0
- InChIKey duplicates: 0
- UniProt duplicates: 0
- Duplicate primary names: 0
- Duplicate entity IDs: 0

A duplicate Teriparatide record (CAS 52232-67-4 / CID 16133850) was found and removed by prior audit work; `MOL-000002` remains the single Teriparatide record.

## Source coverage

- Data: 117 of 135 pages have at least one external link; 129 external links.
- Research: 50 of 56 pages; 50 links.
- Tech: 8 of 26 pages; 11 links.
- Market: 0 of 15 pages; 0 links.
- Knowledge: 11 of 12 pages; 26 links.
- Total external link elements: 237 across 21 distinct domains (PubChem and UniProt dominate).

## FDA record

Official FDA Import Alert 66-79 page checked 2026-12-17: `https://www.accessdata.fda.gov/cms_ia/importalert_1174.html`. It lists Sichuan Jisheng Biopharmaceutical Co., Ltd, entry date 10/15/2025, address No. 3 Jianye Road, Shizhong District, Leshan, Sichuan; product categories 54-D/E/F/G/I, 55, 56, 58, 60–66. The legal name matches exactly; address wording differs from the platform address and requires reconciliation. The record is disclosed at `/company-verification/#fda-import-alert`.

## Required repairs

1. Replace 55 sample records with source-backed records before calling the database production-ready.
2. Replace the 35 `SRC-INTERNAL` records first; do not upgrade them until a source URL is attached.
3. Add external sources to Market records or keep them labelled as internal research notes.
4. Recompute counts and statistics after each batch from one source of truth.
