# Entity Relationships — peptidesapi.co

## 1. Identity contract

Each record has one public ID. The prefix communicates the entity type and is never reused after deletion.

| Prefix | Entity | Portal home |
|---|---|---|
| `MOL-` | Peptide molecule | DATA (also RESEARCH/TECH/MARKET views) |
| `API-` | API product | DATA |
| `MOD-` | Chemical modification | DATA / TECH |
| `PROC-` | Manufacturing process | TECH |
| `MAT-` | Raw material | TECH |
| `EQP-` | Equipment | TECH |
| `MFR-` | Manufacturer / CDMO / supplier organisation | MARKET |
| `SITE-` | Manufacturing site | DATA / MARKET |
| `TGT-` | Biological target | RESEARCH |
| `PUB-` | Publication | RESEARCH |
| `TRIAL-` | Clinical trial | RESEARCH |
| `PAT-` | Patent | RESEARCH |
| `REG-` | Regulatory record | DATA |
| `DOC-` | Controlled document | DATA (restricted) |
| `RFQ-` | Commercial inquiry | MARKET (internal) |

## 2. Relationship vocabulary

Relationships are stored as directed edges with a controlled `relation` value.

| Relation | From → To | Meaning |
|---|---|---|
| `has_api_product` | molecule → API product | Commercial/product record derived from the molecule |
| `has_modification` | molecule → modification | Documented chemical modification |
| `synthesised_by` | molecule/API → process | Process is applicable to the molecule/product |
| `uses_material` | process → material | Material is used in the process |
| `uses_equipment` | process → equipment | Equipment type is used |
| `produced_at` | API/manufacturer → site | Site is associated with the product/manufacturer |
| `manufactured_by` | API → manufacturer | Manufacturer relationship; scope must be stated |
| `studied_in` | molecule → publication/trial | Research association |
| `targets` | molecule → target | Reported biological target; evidence required |
| `claimed_in` | molecule → patent | Patent mentions/claims the molecule |
| `regulated_by` | molecule/API/site → regulatory record | Regulatory record applies to the specific scope |
| `mentions` | publication/patent → molecule | Reverse research association |
| `related_molecule` | molecule → molecule | Analogue/salt/metabolite; avoids merging identities |

## 3. Cross-database view of one molecule

Example: `MOL-000005` (Semaglutide, sample record).

```
DATA            API-000005 → MOL-000005 → PROC-000001 (SPPS) → MAT-000001..000006
RESEARCH        MOL-000005 → TGT-000002 (GLP-1R) → PUB-... / TRIAL-...
TECH            MOL-000005 ← PROC-000001 → EQP-000001 / EQP-000002
MARKET          API-000005 → MFR-... → SITE-...
```

The public record page for `MOL-000005` lists the related entities by portal. The same relationship rows feed all four views. There is no duplicated molecule record per portal.

## 4. Link cardinality and integrity rules

- A molecule may have zero or many API products; an API product must have exactly one molecule.
- A product may have many specifications, but each specification row belongs to one product.
- A process may use many materials; a material may be used by many processes. The join is `process_materials`.
- A material has identity (CAS/name) separate from qualification (`material_qualifications`): a material can be chemically identified but not qualified for a given GMP process.
- A regulatory record has one authority and one scope; it can link to a molecule, product and/or site, but the scope row must make clear which.
- A clinical trial is linked to one or more molecules; trial status is stored per registry record, not as a molecule-level "phase".
- A publication/patent is linked to a molecule only when the source actually mentions it.

## 5. Verification and confidence

`entity_relationships.confidence` is a source-specific editorial label (`high`, `medium`, `low`, `unverified`), not an algorithmic probability. A relationship with `unverified` may be displayed only in the admin/review view, not as a public fact.

## 6. Redirect and alias policy

- If two records are genuinely the same entity, merge the duplicate into the surviving ID and create `entity_aliases`; do not leave two published IDs.
- Never merge two molecules solely because names are similar.
- If an entity is unpublished, keep the ID reserved and return a 410/404 with an explanatory archive page rather than reusing the ID.
