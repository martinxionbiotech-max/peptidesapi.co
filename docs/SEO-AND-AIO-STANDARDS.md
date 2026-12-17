# SEO and AIO standards — peptidesapi.co

## Technical baseline

- One canonical URL per page; canonical host is `https://peptidesapi.co`.
- Title ≤60 characters; meta description 140–155 characters; one H1 per page.
- Internal links resolve to built routes; no orphan indexable pages.
- `robots.txt` points to the custom `sitemap.xml`; noindex pages are excluded from the sitemap.
- Sitemap `lastmod` uses the record or article date, not the build date. Static pages use their review date.
- 404 page is present and not indexable.

## Structured data

- Use only factually supported schema: `Organization`, `WebSite`, `WebPage`, `BreadcrumbList`, `Article`, `FAQPage`, `TechArticle`, `CollectionPage`, `DefinedTerm`, `ContactPoint`.
- Do not mark a molecule identity or a sample API record as a commercial `Product`.
- Do not invent ratings, reviews, prices, availability or certifications.
- Use stable `@id` references and validate JSON-LD after every build.

## AIO / machine-readable layer

- `llms.txt` covers every sitemap URL and separates HTML pages from markdown sidecars.
- Markdown sidecars exist for the knowledge notes and remain alternate representations, not duplicate indexable pages.
- Entity pages expose identity, sources, verification state, related records and limitations.
- External sources are linked where a record makes a factual claim; source URLs are visible to readers.

## Indexation policy

- Index: original knowledge notes, source-linked entity records, collection guides, company/trust pages and substantial technology pages.
- Review for noindex: thin demonstration records, low-value search utility pages and duplicate candidate pages. Do not apply blanket noindex to an entire database.
- Sample records keep an explicit sample label and must not be presented as verified commercial products.
- Search-result parameter combinations are not submitted to the sitemap.

## Measurement

After each build run `npm run build`, `npm run verify` and the static-site audit. Report page counts, metadata exceptions, broken links, sitemap URLs, llms coverage and schema counts. Do not claim ranking or AI-citation improvements from code changes alone.
