# Unresolved issues

## Data

1. 55 `sample` records remain; 155 `partially_verified`; 0 `verified`.
2. 35 records use only `SRC-INTERNAL`: documents 2, equipment 4, manufacturers 3, materials 8, modifications 3, patents 1, processes 1, products 6, signals 1, sites 3, suppliers 3.
3. Market has 15 pages with 0 external source links; 10 listing entities are sample records.
4. FDA Import Alert address wording needs reconciliation: FDA record says No. 3 Jianye Road, Shizhong District; the platform address says No. 3 Jianye Avenue, High-tech Zone. Name match is exact; do not merge addresses without a public source.

## Content

1. 18 collection guides have no explicit stance block; editorial stance coverage is 11/29 (38%).
2. Entity page depth is thin (data 177, research 149, tech 183, market 176 median words).
3. Only 11 knowledge markdown sidecars exist; other page families have no sidecar.
4. 30-topic content plan exists; topics are not publications until sourced and reviewed.

## Technical

1. `/search/` is a 93-word utility page; decide index/noindex.
2. `ChemicalSubstance` schema is not implemented; do not add without a safe mapping.
3. Production deployment was not verified; `peptidesapi.co` custom domain was not resolving during audit.
4. RFQ API and notification flow were not tested against a live production endpoint.

## Manual approvals required

- Operator must confirm whether the FDA address is the same facility and provide any current corrective documentation.
- Operator must provide current sources for sample market records before they can be upgraded.
- If a named individual reviewer is desired, provide a real name, role and authorization; do not invent one.
