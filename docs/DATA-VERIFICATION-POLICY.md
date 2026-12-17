# Data verification policy — peptidesapi.co

## Record states

| State | Meaning | Public treatment |
|---|---|---|
| `verified` | Identity or claim checked against a named public source and recorded with a source URL and review date. | May be used as a verified record; still not a product approval. |
| `partially_verified` | One or more identity fields checked against a public source; other fields are deliberately not asserted. | Indexable with an explicit scope note. |
| `unverified` | Record exists but the claim has not been checked against a source. | Must not be presented as a fact. |
| `sample` | Demonstration record for the data model. | Must be visibly labelled; not a commercial, scientific or regulatory fact. |
| `archived` | Retained for history but no longer current. | Excluded from current counts and prominent search results. |
| `under_review` | A correction, conflicting source or new evidence is being assessed. | Label visible; do not overwrite silently. |

## Source hierarchy

1. Primary government or regulator record.
2. Official registry, pharmacopoeia, clinical-trial or publication record.
3. Company regulatory filing or official company document.
4. Independent industry source, then secondary reference.
5. Internal editorial note (never sufficient alone for a `verified` claim).

## Required fields

Where applicable: record ID, record type, primary name, alternative names, source URL, publisher, publication date, last verification date, verification state, reviewer note and data limitations.

## Rules

- Do not upgrade a record to `verified` solely because the operator supplies the information.
- Do not merge a company-level recognition into a product approval, a site GMP certificate or a batch result.
- Conflicting scientific values are flagged for review; they are not silently overwritten.
- A duplicate identifier, stale source or broken external URL is a data-quality issue. Record it and resolve it with a source.
- `sample` records remain clearly labelled until replaced by a reviewed record with a public source.
- The FDA Import Alert 66-79 disclosure is a public regulatory listing, not a product-specific finding or a blanket prohibition. See `/company-verification/#fda-import-alert`.
