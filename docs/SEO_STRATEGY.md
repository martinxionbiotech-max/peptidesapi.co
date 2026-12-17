# SEO Strategy — peptidesapi.co

## 1. Objective

Earn organic and AI-search visibility for entity-level queries such as "semaglutide CAS", "peptide API manufacturer", "SPPS peptide synthesis", and "peptide regulatory database", without generating thin pages for every keyword.

The priority order is: entity clarity → source traceability → crawlable HTML → unique metadata → structured data. Page count is not a goal.

## 2. URL model

```
/                                      platform homepage
/data/                                 DATA portal
/data/molecules/                       molecule index
/data/molecules/MOL-000001/            molecule detail
/data/products/API-000001/             API product detail
/data/regulatory/REG-000001/           regulatory record
/research/                             RESEARCH portal
/research/publications/PUB-000001/     publication detail
/research/trials/TRIAL-000001/         clinical trial detail
/tech/                                 TECH portal
/tech/processes/PROC-000001/           process detail
/tech/materials/MAT-000001/            material detail
/market/                               MARKET portal
/market/manufacturers/MFR-000001/      manufacturer detail
/search/                               global search
/about/ /sources/ /contact/            utility pages
```

Rules:

- Stable lowercase slug + ID; ID is the canonical entity key.
- Every record has one canonical URL; host rewrite never creates a second indexable URL.
- Filters and search combinations use query parameters and are `noindex, follow` where they create near-duplicate result pages.
- Collection indexes are static HTML with records reachable by normal links; search is an enhancement.
- No `/zh/` or language routes in Phase 1; architecture leaves room for future locale prefixes, but none are published yet.

## 3. Metadata

- One H1 per page; title ≤ 60 characters; description 140–155 characters for English.
- Titles follow patterns such as `Semaglutide (MOL-000005) — Peptide Record` or `SPPS: solid-phase peptide synthesis — TECH`.
- Every page has a self-referencing canonical, Open Graph title/description/URL and a meaningful image only where an actual asset exists.
- Do not auto-generate a separate page for every synonym. Synonyms are stored on the canonical record.

## 4. Structured data policy

| Page | Schema |
|---|---|
| Root | `Organization`, `WebSite` |
| Portal / collection / record | `WebPage`, `BreadcrumbList` |
| Editorial article | `Article` or `TechArticle` |
| Dataset/collection with a real data download | `Dataset` only when the download exists |
| Molecule record | `DefinedTerm` / `ChemicalSubstance` when identity is verified; no fake Product schema |
| API product | `Product` only when genuine offer fields exist; otherwise no Product schema |
| Publication | `ScholarlyArticle` with DOI/PMID only when verified |
| Clinical trial | `MedicalStudy`/`Study` only when registry fields are present |

No `aggregateRating`, `review`, price or availability is invented. A scientific record is not a commercial product.

## 5. XML sitemaps and discovery

- Generate `sitemap.xml` at build time from the same entity registry as the pages.
- Split production sitemaps by portal/type when one file exceeds 10k URLs: `/sitemaps/data.xml`, `/sitemaps/research.xml`, etc.
- `robots.txt` allows public pages and points to the sitemap.
- `llms.txt` lists the platform structure and key public pages; generated at build time, not a static hand-written file.
- Every published record has at least one inbound link from its collection index and one cross-database link where a relationship exists.

## 6. Global search and AI answer engines

- Public search results are real HTML results after a query; the search page is not a blank client-only shell.
- Include entity IDs, definitions and source links in the HTML, not only in JSON.
- Use descriptive headings and short answer paragraphs on collection pages.
- Do not block GPTBot/ClaudeBot/PerplexityBot by default; review policy centrally.
- Keep content original: explain identity gaps, limits and decisions rather than paraphrasing a database record.

## 7. Quality controls

- No thin placeholder pages: a record must have at least one identity field, one descriptive sentence and one source or explicit gap statement.
- `sample` records are excluded from production sitemap/indexability until replaced.
- Duplicate title/description checks run in build verification.
- Broken-link, canonical, H1, JSON-LD parse and sitemap coverage checks are release gates.
- Time-sensitive claims carry a source date; regulatory status is scoped to authority, jurisdiction and product/site.
