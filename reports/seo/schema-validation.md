# JSON-LD schema validation — peptidesapi.co

**Build:** 2026-12-17 local `site/dist`; 263 HTML pages.

## Node counts

| Type | Count |
|---|---:|
| ListItem | 978 |
| ContactPoint | 789 |
| DefinedTerm | 420 |
| Organization | 286 |
| PropertyValue | 263 |
| PostalAddress | 263 |
| ImageObject | 263 |
| WebSite | 263 |
| WebPage | 263 |
| BreadcrumbList | 263 |
| CreativeWork | 26 |
| CollectionPage | 23 |
| Question / Answer | 22 each |
| Dataset | 18 |
| Article | 11 |
| Thing | 11 |
| FAQPage | 11 |
| ItemList | 1 |
| AboutPage | 1 |
| TechArticle | 1 |

## Findings

- Every HTML page has at least one JSON-LD block and a BreadcrumbList.
- All parsed JSON-LD blocks were valid JSON; no parse failures found.
- Organization includes legal name, USCC, address, logo, sameAs and three ContactPoint roles.
- Article, FAQPage and TechArticle are present on knowledge/methodology pages.
- `Product` is deliberately not emitted for sample API records: a sample record must not be marked as a commercial product.
- `ChemicalSubstance` is not currently emitted for molecule pages. Consider adding it only if identity/specification boundaries are preserved and fields are factually supported.

## Recommendations

1. Keep `DefinedTerm` for collection entity records until a reviewed `ChemicalSubstance` mapping exists.
2. Do not add ratings, reviews, prices, availability or certifications without source evidence.
3. Re-run JSON-LD parsing after each content change; validate JSON syntax and entity IDs.
4. Add `ContactPage` only when the contact page has a stable search/entity role; current Organization contactPoint already covers the mailboxes.
