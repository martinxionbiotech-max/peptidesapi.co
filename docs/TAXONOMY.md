# Taxonomy — peptidesapi.co

## 1. Principles

- Taxonomy is a controlled vocabulary, not a free-text tag list.
- A term has a stable `scheme + code`, a human label and an optional parent.
- Public pages use the term label; API/admin uses the code.
- Ambiguous terms require a definition and, where relevant, a scope note.
- Taxonomy does not imply regulatory status or commercial availability.

## 2. Core schemes

### 2.1 Entity type

`molecule`, `api_product`, `modification`, `process`, `material`, `equipment`, `manufacturer`, `site`, `target`, `publication`, `clinical_trial`, `patent`, `regulatory_record`, `document`, `rfq`.

### 2.2 Peptide class

- `linear_peptide`
- `cyclic_peptide`
- `disulfide_cyclic_peptide`
- `lipopeptide`
- `glycopeptide`
- `peptidomimetic`
- `depsipeptide`
- `conjugate_peptide`
- `recombinant_peptide`
- `synthetic_peptide`
- `other`

A molecule may have more than one class (for example, a cyclic lipopeptide).

### 2.3 Chemical modification

`acetylation`, `amidation`, `d_amino_acid`, `n_methylation`, `lipidation`, `cyclisation`, `pegylation`, `glycosylation`, `conjugation`, `isotope_labeling`, `phosphorylation`, `sulfation`, `other_documented`.

Each modification record states its chemical description, structural implication, purpose, applicable molecules, evidence quality and source.

### 2.4 Manufacturing process

`SPPS`, `LPPS`, `hybrid_synthesis`, `recombinant_expression`, `fermentation`, `cyclisation`, `conjugation`, `cleavage`, `deprotection`, `purification`, `lyophilisation`, `scale_up`, `process_development`, `analytical_control`.

### 2.5 Raw material category

`amino_acid_derivative`, `resin`, `coupling_reagent`, `additive`, `solvent`, `cleavage_reagent`, `scavenger`, `purification_material`, `chromatography_resin`, `membrane_filter`, `formulation_excipient`, `buffer`, `stabiliser`, `consumable`, `packaging`.

The material record uses `identity` fields and `qualification` fields separately. A category or CAS does not establish process qualification.

### 2.6 Analytical method

`rp_hplc`, `uplc`, `ion_exchange_chromatography`, `size_exclusion_chromatography`, `preparative_hplc`, `lc_ms`, `amino_acid_analysis`, `peptide_mapping`, `water_determination`, `residual_solvent_analysis`, `impurity_characterisation`, `endotoxin_testing`, `bioburden_testing`, `stability_testing`.

### 2.7 Therapeutic / research area

`metabolic_endocrinology`, `oncology`, `cardiovascular`, `infectious_disease`, `neurology`, `immunology`, `dermatology`, `reproductive_health`, `bone_metabolism`, `gastroenterology`, `rare_disease`, `other`.

These labels describe research/clinical context, not an approved indication unless a regulatory record confirms it.

### 2.8 Regulatory authority and status

Authority codes: `FDA`, `EMA`, `EDQM`, `MHRA`, `NMPA`, `PMDA`, `HEALTH_CANADA`, `TGA`, `WHO`, `OTHER`.

Status codes: `approved`, `marketing_authorisation`, `clinical_trial`, `dmf_filed`, `gmp_certificate`, `withdrawn`, `suspended`, `not_applicable`, `unknown`.

`dmf_filed` is not an approval. `gmp_certificate` belongs to a site/scope, not automatically to every product made there.

### 2.9 Source type

`official_regulator`, `official_company`, `scientific_publication`, `patent_database`, `clinical_trial_registry`, `manufacturer_document`, `independent_industry`, `secondary_reference`, `internal_editorial`.

### 2.10 Verification and review state

Verification: `verified`, `partially_verified`, `unverified`, `disputed`, `outdated`, `archived`, `sample`.

Review workflow: `draft`, `ai_processed`, `pending_review`, `verified`, `published`, `archived`.

A record with verification `sample` is a demonstration record and must not be represented as a verified commercial fact.

### 2.11 Procurement signal kind

`public_demand`, `direct_inquiry`, `inferred_opportunity`.

Only `direct_inquiry` can originate from an RFQ record; `inferred_opportunity` must never be labelled as a purchase order.
