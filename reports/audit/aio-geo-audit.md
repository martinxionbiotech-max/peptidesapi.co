# AIO / GEO / E-E-A-T audit — peptidesapi.co

## Machine-readable coverage

- `llms.txt`: 260 sitemap URLs covered before the two new policy pages; current sitemap is 262 and the site-pages list was extended with editorial-policy and conflict-of-interest.
- llms includes 11 knowledge notes, 11 markdown sidecars and 262 sitemap URLs; check after build that set difference is empty.
- Markdown sidecars: 11 (`/knowledge/<slug>/index.md`); entity pages have no markdown sidecars yet.
- HTML remains canonical; markdown alternates are separate files, not indexable duplicates.

## Structured data

- 263/263 pages have JSON-LD and BreadcrumbList.
- 263 Organization nodes; ContactPoint 789 (3 roles per page); WebPage 263; PropertyValue 263; ImageObject 263; DefinedTerm 420; FAQPage 11; Article 11; TechArticle 1; CollectionPage 23; Dataset 18.
- No JSON-LD parse failures found in the current build.
- `Product` is intentionally not used for sample API records; a sample record must not be marked as a commercial product.
- `ChemicalSubstance` is not used for molecule pages; the current model uses DefinedTerm plus identity fields. Adding ChemicalSubstance would be a later schema decision, not a blanket upgrade.

## Source visibility

- External links are present on 188 of 263 pages; 237 external link elements across 21 domains.
- Knowledge notes have 26 external links; data pages 129; research 50; tech 11; Market 0.
- Sources page and company verification carry government/industry references; FDA record is linked from company verification, compliance and declarations.

## Gaps

1. Add markdown sidecars for collection guides and high-value entity pages after deciding the AIO surface.
2. Add source-backed detail to Market and Tech pages; currently they are under-sourced.
3. Add `ChemicalSubstance` only after validating which identity fields it would carry.
4. Do not claim AI citations or search visibility improvements from schema/metadata changes alone.

## E-E-A-T

- Operator identity is explicit; operator relationship is disclosed in About, company verification, editorial policy, footer and Organization schema.
- `/methodology/` 965 words; `/company-verification/` now includes FDA Import Alert 66-79 disclosure; `/sources/` 712; `/about/` 601.
- `/editorial-policy/` and `/conflict-of-interest/` are new and linked from the footer and sitemap.
- Knowledge notes have `reviewedBy`, FAQPage, visible stance and sidecars.
- Remaining: independent third-party validation, real reviewer identity (not invented), and real source records for sample pages.
