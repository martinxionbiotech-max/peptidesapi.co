# Technical SEO audit — peptidesapi.co

## Build and routes

- 263 HTML pages; `404.html` generated; `verify` reports 262 indexable and 262 sitemap URLs.
- Route inventory: `reports/seo/route-inventory.csv` (263 rows).
- Internal link audit: `reports/seo/internal-link-audit.csv`; 0 broken internal links; only `/admin/` has zero inbound and is intentionally noindex.
- Maximum click depth from home: 3.
- Sitemap: custom `sitemap.xml`; 262 URLs; robots.txt points to `https://peptidesapi.co/sitemap.xml`.
- Sitemap audit: `reports/seo/sitemap-audit.csv`.
- Sitemap lastmod now uses record/article dates where available; static trust pages use their review date. Before this change all 262 URLs shared one date.

## Metadata

- Title >60 / empty: 0 / 0.
- Description outside 140–155 / empty: 0 / 0.
- Duplicate title / description / canonical: 0 / 0 / 0.
- H1 not exactly one: 0.
- Canonical missing: 0.
- `noindex`: 1 (`/admin/`).
- Title median: 27 characters; some static/index titles are short (`Disclaimer`, `Terms of use`, `Sites — MARKET`). No length failure, but title composition should be improved in a later pass.

## Indexation

- All public pages except `/admin/` are in the sitemap.
- `/search/` is a 93-word utility page; consider expanding or setting `noindex` if it does not serve a distinct search intent.
- 55 sample entity pages remain indexable with visible sample labels. Production policy should decide whether thin sample pages stay indexable after real records replace them.
- `reports/seo/indexation-recommendations.csv` records the recommended treatment by page family.

## Schema

See `reports/seo/schema-validation.md`. All 263 pages have JSON-LD; 263 BreadcrumbList; 263 Organization; 286 Organization-like nodes including publisher references; no syntax errors found. Entity pages use `DefinedTerm`; molecule-specific `ChemicalSubstance` is not implemented and should only be added after reviewing the identity/specification boundary.

## Remaining technical work

1. Replace sample records, then re-check counts and sitemap set difference.
2. Decide indexation for `/search/` and thin sample pages.
3. Audit live HTTP headers, HTTPS, `www` redirect and Cloudflare routing after DNS is connected.
4. Re-run sitemap and canonical checks against the production domain.
