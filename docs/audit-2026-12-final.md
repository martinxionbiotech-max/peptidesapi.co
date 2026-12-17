# peptidesapi.co — Fresh Deep Audit (2026-12-17)

**Audit object:** local Astro build in `site/dist` (built from commit `143f20e`), not a live crawl. `peptidesapi.co` does not resolve, so DNS, TLS, CDN, headers in transit, analytics and live API/form behavior were not tested.

**Repository state:** `git status` clean (`main...origin/main`); audit based on current main.

**Required commands run:**

- `cd site && npm run build` — passed; Astro reported `264 page(s) built in 1.85s`.
- `cd site && npm run verify` — passed; `{htmlPages: 263, indexable: 262, sitemapUrls: 262, searchRecords: 221, forms: 4, noindexCount: 1, errors: []}`.
- `python3 /home/ubuntu/.hermes/skills/devops/static-site-content-audit/scripts/site-audit.py dist` — passed with the measurements below.

**Production status: NOT PRODUCTION-READY.** The indexable build still contains 55 `sample` records (including 35 `SRC-INTERNAL`-only records), 155 `partially_verified` records, and **0 `verified` records**. This fails the site's own `/methodology/` rule that sample records must be replaced or excluded from the indexable set before production publication.

## 1. Build Counts and Audit Scope

| Item | Fresh measurement |
|---|---:|
| Total HTML files | 264 (263 directory `index.html` pages + `404.html`) |
| Indexable pages / sitemap URLs | 262 / 262 (exact set match, 0 duplicates) |
| Noindex pages | `/admin/` (not in sitemap) + `/404.html`; 0 other noindex pages |
| Search records (`search-index.json`) | 221 = 210 entities + 11 knowledge notes |
| Entity verification states | 55 `sample`, 155 `partially_verified`, **0 `verified`**, 0 `unverified` |
| Internal-only entities | 35 (all `sample`; no external source URL) |
| Entity relationships (`related`) | 272 directed links (fresh count; baseline said 224), 0 missing targets |
| Knowledge notes / collection guides | 11 / 18 |
| Markdown sidecars | 11 (one per knowledge note) |
| JSON-LD | 264/264 HTML files contain valid JSON-LD; 0 parse errors |
| Internal links / assets | 0 broken anchors; 0 broken assets; 0 indexable orphan pages |

The only unreachable/orphan page is the intentionally `noindex` `/admin/` page. All 262 indexable pages are reachable from `/` within 3 clicks (depth distribution: 0=1, 1=43, 2=154, 3=64). `/404.html` is noindex and excluded from the sitemap.

Representative pages inspected: `/`, `/data/`, `/research/`, `/tech/`, `/market/`, `/knowledge/`, `/about/`, `/company-verification/`, `/methodology/`, `/sources/`, `/contact/`, `/rfq/`, `/editorial-policy/`, `/conflict-of-interest/`, `/data/molecules/`, `/data/molecules/MOL-000001/` (sample), `/data/molecules/MOL-000080/` (partial), `/research/targets/TGT-000001/`, `/research/targets/TGT-000043/` (partial), `/market/manufacturers/MFR-000001/` (internal-only), `/tech/processes/PROC-000001/`, `/data/products/API-000005/`, and selected knowledge notes.

### Measurement caveats

- `site-audit.py` reports `sitemap-0.xml` / `sitemap-index.xml` as missing. This site deliberately serves a valid custom `/sitemap.xml` (262 `<loc>` URLs) and `robots.txt` points to it; this is **not** a defect.
- `site-audit.py` reports `pages with external links: 263/263`. That regex counts absolute canonical/JSON-LD URLs. Counting real outbound `<a href="https://...">` anchors gives **190/263 index pages**, 239 external anchor tags, 199 unique external URLs, 21 domains, and 0 anchors missing `rel`.
- `site-audit.py` reports `0 near-duplicate pairs` because it only compares pages with `>300` words (39/263 pages). All 210 entity pages are below that cutoff, so the tool never examines them. Re-running the same 5-gram tokenization over all 263 pages finds widespread entity-template similarity (details in 原创性 below).
- No Chromium/Playwright headless browser is installed, and adding one would violate the read-only constraint. Rendered mobile overflow was therefore not measured; static responsive review is reported under QA limits.

## 2. Seven-Dimension Score

| Dimension | Weight | Score (0–100) | Weighted score | Basis |
|---|---:|---:|---:|---|
| **完整度** Completeness | 15% | 84 | 12.60 | Complete IA/routes/metadata; production data and editorial team still incomplete |
| **SEO** | 20% | 67 | 13.40 | Strong technical SEO; sample indexation, thin pages, truncated descriptions, schema host mismatch |
| **AIO** | 15% | 70 | 10.50 | Complete `llms.txt`, sidecars and valid JSON-LD; semantic schema and inline-citation gaps |
| **数据一致性** Data consistency | 15% | 58 | 8.70 | Clean IDs/relations; systematic sample-vs-partial label contradictions and subdomain URL conflicts |
| **原创性** Originality | 15% | 55 | 8.25 | Knowledge/policy prose is original; 210 entity pages are template-dominated |
| **主观见解** Subjective insight | 10% | 62 | 6.20 | All 11 notes have explicit stances; only 4.2% of pages and no named expert voice |
| **内容深度** Content depth | 10% | 50 | 5.00 | Strong 11 knowledge notes and trust pages; 203/263 pages under 200 words |
| **Overall weighted score** | **100%** | | **64.7 / 100** | Exact weighted sum 64.65, rounded to one decimal |

## 3. Dimension Evidence

### 1. 完整度 — Completeness: 84 / 100 (weighted 12.60)

- **Full information architecture exists:** 4 portals, 18 collections, 210 entity records, 11 knowledge notes, 18 collection guides, 19 static/trust pages, search, RFQ, 404, admin, sitemap, robots, `llms.txt`, and 11 markdown sidecars are all built.
- **Required routes verified:** every required hub, legal/policy page and representative record page returns a built `index.html` with complete metadata and one H1.
- **Crawl integrity is strong:** 0 broken internal anchors or assets, 0 indexable orphan pages, and all 262 indexable pages are reachable within 3 clicks.
- **Machine-readable coverage is complete:** 262/262 indexable pages are in `sitemap.xml` and `llms.txt`; 11/11 knowledge notes have `.md` sidecars.
- **Production completeness gaps remain:** 0 verified records; 35 internal-only sample records; only 1 patent, 1 signal, 2 documents and 2 regulatory records; all 10 Market records are samples; no published correction log and no named editorial team page.
- **Local-build limits:** custom-domain resolution, HTTPS/TLS, live headers and RFQ backend (`/api/v1/rfqs`) cannot be verified from `site/dist`; the RFQ form's endpoint is outside the static output.

### 2. SEO — 67 / 100 (weighted 13.40)

- **Metadata hygiene is clean:** 263/263 index pages have title, description, canonical, robots, viewport, Open Graph and Twitter tags; 0 duplicate titles/descriptions/canonicals; 263/263 have exactly one H1.
- **Title/description ranges pass:** titles 10–60 chars (median 27), descriptions 140–154 chars (median 151), 0 empty, 0 out of range.
- **Index controls and crawling pass:** only `/admin/` and 404 are noindex; 262/262 sitemap URLs match indexable pages; 0 broken internal links; 0 indexable orphans; maximum click depth is 3.
- **Descriptions are mechanically truncated:** 241/263 descriptions end with `…` (210/210 entity pages, 18/18 collection indexes, 4/4 portal hubs, 9/11 knowledge notes), because `fitDescription` forces a 140–155 character length. 53 entity descriptions (36 of them on `partially_verified` records) literally say “Sample record”.
- **Thin/templated index quality risk:** 203/263 pages have under 200 words and 224/263 have under 300 words; 21,835 of 21,945 entity-page pairs exceed 0.12 5-gram Jaccard similarity. The 55 sample records (including 35 internal-only) remain in the sitemap and `llms.txt`.
- **Schema/URL/social defects:** 18 collection pages contain 246 schema URLs on non-canonical `data/research/tech/market.peptidesapi.co` subdomains; 22 pages visibly show those subdomains; all 264 HTML files share the same single `og:image`. The canonical domain does not resolve, so live indexation cannot be validated.

### 3. AIO — 70 / 100 (weighted 10.50)

- **`llms.txt` coverage is complete:** 25,035 bytes, 277 URL occurrences / 273 unique URLs = all 262 indexable HTML pages plus 11 knowledge `.md` sidecars; `/admin/` and 404 are correctly excluded. Four policy/operator URLs repeat intentionally.
- **Structured data is present and valid JSON:** 264/264 HTML files parse cleanly, 0 pages without JSON-LD, 0 duplicate `@id` within a page. Node counts include Organization 264, WebSite 264, WebPage 264, BreadcrumbList 264, DefinedTerm 420 (210 entity nodes + 210 collection `hasPart` nodes), CollectionPage 23, Article 11, FAQPage 11, TechArticle 1, AboutPage 1, ItemList 1.
- **Knowledge notes are AI-extraction friendly:** all 11 have markdown alternates, Article schema with citation arrays, 2 FAQ entries each, 5–7 sections, and 3–4 related-record links in HTML.
- **Entity semantics are weakened:** 210 top-level DefinedTerms have no `url`; `WebPage.about` points to the Organization on 243 pages instead of the page entity/topic; 246 collection schema URLs use the wrong subdomain host; Article `author` and `reviewedBy` are organizations without named experts.
- **Inline sourcing is absent:** 0 of 11 knowledge bodies contains an inline citation; sources appear only in a sidebar. Four article source URLs are generic homepages rather than record-level locators.
- **Source coverage is uneven:** entity records with at least one external source: DATA 117/128 (91.4%), RESEARCH 50/51 (98.0%), TECH 8/21 (38.1%), MARKET 0/10 (0%), overall 175/210 (83.3%); 35 records are internal-only. The search index also drops 36 rendered article-to-entity related links (`related: []` on all 11 article entries).

### 4. 数据一致性 — Data Consistency: 58 / 100 (weighted 8.70)

- **Primary identifiers are clean:** 0 duplicate entity IDs or names; 0 duplicate CAS (114 values), PubChem CID (112), InChIKey (106), UniProt (43), DOI, PMID or trial Registry IDs. Repeated `MFR-000001` (2 sites) and `API-000005` (3 quality records) are intentional foreign keys, not duplicates.
- **Relationship graph is referentially clean:** 272 directed relationships (fresh count vs 224 in the prior baseline), 0 dangling target IDs, 0 duplicate relation pairs, 0 self-links; 39 entities have no outbound relation and 64 have no inbound relation.
- **Status distribution is internally countable:** 55 `sample`, 155 `partially_verified`, 0 `verified`, 0 `unverified`. The 35 internal-only records are all `sample`: documents 2, equipment 4, manufacturers 3, materials 8, modifications 3, patents 1, processes 1, products 6, signals 1, sites 3, suppliers 3.
- **Verification-state contradictions are systematic:** 155 `partially_verified` pages carry the sample-only sidebar text “Sample records demonstrate structure…”, and collection tables render all 155 partial rows with `badge-sample`. 53 entity meta descriptions say “Sample record” (36 partial). Home says “210 sample records” and “112 Sample molecules”; portals label their records as samples; `/sources/` says all 210 are demonstration records; `/search/` says “210 sample records indexed”.
- **Canonical/URL conflicts:** 18 collection pages use `https://data|research|tech|market.peptidesapi.co/{collection}/` in 246 JSON-LD URLs and visible metadata, while their canonical and actual route is `https://peptidesapi.co/{portal}/{collection}/`.
- **Minor source/data drift:** `CollectionKey` omits `sites` even though `PORTALS.market.collections` includes it and `COLLECTIONS.sites` exists; `search-index.json` loses 36 article related links; the build/verify pipeline does not run a TypeScript typecheck.

### 5. 原创性 — Originality: 55 / 100 (weighted 8.25)

- **Editorial and policy content is original:** the 11 knowledge notes are mutually distinct (0/55 pairs above 0.12, median Jaccard 0.022, max 0.037); the 18 collection guides are original 75–116 word boundary explanations; methodology, company verification, editorial policy and conflict-of-interest pages are site-specific.
- **Visual/data assets are original and unique at the identifier level:** custom SVG illustrations/diagrams, unique molecule/target identifiers (CAS, formula, InChIKey, UniProt), 0 duplicate titles/descriptions/canonicals.
- **Entity prose is template-dominated:** 518 entity field rows reduce to 249 unique label-value pairs (52% repeated); 106 molecules share the identical PubChem “Record scope” sentence and 40 targets share the identical UniProt scope sentence; all 210 entity descriptions inherit the same forced boilerplate.
- **Full-population similarity is high for entity pages:** using the audit tool's own 5-gram tokenization across all 263 pages, 21,835/21,945 entity-page pairs exceed 0.12 (median 0.203; 12 pairs ≥0.80; max 0.915 for `TGT-000034` vs `TGT-000040`). Within molecules, median similarity is 0.526 (max 0.831); within targets, 0.517 (max 0.915).
- **Why the baseline said 0 pairs:** `site-audit.py` screens only pages over 300 words (39/263); the 210 entity pages (139–238 words) are excluded. The 11 knowledge notes remain genuinely differentiated.

### 6. 主观见解 — Subjective Insight: 62 / 100 (weighted 6.20)

- **Strong explicit stances in knowledge notes:** 11/11 notes contain an “In our view” section with concrete buyer rules, e.g. ask for the specification before the lot COA; treat GLP-1 capacity claims as a document request, not a supplier ranking; separate company, site and product.
- **Editorial positions are consistent:** methodology, editorial policy and conflict-of-interest pages take clear positions on evidence boundaries, operator disclosure, no paid rankings and treatment of negative information.
- **Coverage is narrow:** explicit stance appears on only 11/263 pages (4.2%); 0/18 collection guides have an explicit opinion section; 0/210 entity pages provide analysis or recommendations.
- **Voice and authority are organizational:** “In our view” is attributed to Peptides API Intelligence, and knowledge notes name “Sichuan Jisheng Technical Team” as reviewer, with no named individual or credentials.
- **Market insight is constrained:** all 10 Market records are samples with 0 external sources, leaving capacity/competitor commentary mostly conceptual; several notes rely on only 1–2 broad sources.

### 7. 内容深度 — Content Depth: 50 / 100 (weighted 5.00)

- **Knowledge and trust pages are substantive:** knowledge notes median 716 words (564–856), 5–7 sections, 2 FAQs, 1–4 sources and 3–4 related records; methodology 965, company verification 1,200, editorial policy 909, sources 712, about 601, conflict-of-interest 637.
- **Site-wide depth is thin:** across 263 index pages, median is 177 words; 203 pages have under 200 words, 224 under 300, and 36 under 150.
- **Section medians confirm record thinness:** DATA 177 words, RESEARCH 149, TECH 183, MARKET 176; molecules median 176 (154–232), targets median 147 (139–201). Entity pages typically carry 2–5 identifiers and 2–4 fields with no explanatory narrative.
- **Collection guides are short:** 18 guides are 75–116 words each; `/rfq/` is 245 words, `/contact/` 374, `/corrections/` 311, and `/search/` is only 93 words yet indexable.
- **Relationship and citation depth is incomplete:** 39/210 entities have no outbound related records and 64/210 have no inbound relation; 0 knowledge notes have inline citations.
- Depth is concentrated in 11 knowledge notes and four trust pages rather than across the 210-record database.

## 4. E-E-A-T and Trust Findings

**Strengths**

- **Operator transparency is strong:** legal name, USCC `91511100337840136D`, Leshan address, 10 company-level external sources (government records, releases, official lists, industry database and regulator index), Organization schema, footer disclosure and `/company-verification/` all align.
- **Conflict disclosure is explicit:** `/conflict-of-interest/` and `/editorial-policy/` state that the operator is a peptide API manufacturer, explain the structural conflict, reject paid rankings/endorsements, and treat company-controlled material as non-independent.
- **Evidence policy is unusually clear:** verification labels, source hierarchy, separation of identity/specification/batch, filing/approval, trial/efficacy and company/site/product are documented in `/methodology/`, `/sources/`, `/declarations/` and `/compliance/`; no fake reviews, ratings or certifications were found.
- **Record-level sourcing is good where enrichment exists:** 175/210 entities have external record-level sources (189 external source entries), with 0 duplicate CAS/CID/InChIKey/UniProt identifiers and 272/272 relationship targets resolving.

**Gaps**

- **No verified evidence base:** 0 `verified`, 55 `sample` (35 internal-only) and 155 `partially_verified`; sample records remain indexable in sitemap/`llms.txt`, contrary to the site's own production rule.
- **Verification messaging undermines trust:** 155 partial records are visually and textually treated as samples in table badges and sidebar boundaries; homepage/portal/source/search copy says all 210 are samples. The public status language is not reliable enough for due diligence.
- **Weak named expertise:** no individual author, reviewer, credential or biography; `/about/` and knowledge bylines do not identify a responsible human expert. “Sichuan Jisheng Technical Team” is an organization label, not verifiable personal expertise.
- **Citation practice is shallow:** 0 inline citations in the 11 knowledge notes; 4 source entries point to generic homepages; 3 notes have only one source; TECH has external sources on 8/21 records and MARKET on 0/10.
- **Corrections and negative-information transparency are incomplete:** `/corrections/` explicitly says no public correction log is published yet. A prior external regulatory disclosure was removed at operator request; the current build contains only the general handling policy in `/editorial-policy/`.
- **Model-vs-operator separation is disclosed but unverified externally:** no independent reviewer, audit trail, or third-party oversight is named; this is appropriately not claimed as independence, but it limits trust in company-adjacent records.

**E-E-A-T verdict:** strong policy/transparency architecture and solid operator identity; insufficient execution in verified data, named human expertise, inline sourcing, correction history and active adverse/regulatory disclosure.

## 5. Top 5 Weaknesses

1. **Production data gate fails:** 55 sample records (including 35 `SRC-INTERNAL`-only) remain publicly indexable, with 0 verified records and only 155 partial records; Market is 10/10 samples with 0 external sources.
2. **Verification-state contradictions:** 155 partial records carry sample-only boundary copy and sample table badges; 53 entity descriptions say “Sample record”; homepage, portals, sources and search mislabel all 210 records as samples.
3. **Thin, template-dominated entity pages:** 203/263 pages are under 200 words; 518 entity field rows contain only 249 unique label-value pairs; 21,835/21,945 entity pairs exceed 0.12 similarity (max 0.915). The baseline's “0 near-duplicates” only screened 39 pages.
4. **Schema/URL and social metadata defects:** 246 collection schema URLs and 22 visible pages use non-canonical portal subdomains; 210 top-level DefinedTerms omit `url`; `WebPage.about` points to Organization on 243 pages; all 264 HTML files share one OG image.
5. **E-E-A-T execution gaps:** no named authors/reviewers or credentials, 0 inline citations in knowledge notes, no published correction log, uneven external-source coverage (Market 0/10, TECH 8/21), and no active adverse-regulatory disclosure page.

## 6. Priority Fix List

Estimated gains are indicative overall weighted-score points and overlap; do not treat them as strictly additive.

1. **[P0] Replace or exclude sample/internal-only records from the indexable set.** Remove the 35 `SRC-INTERNAL` records and replace/upgrade the 55 `sample` records, starting with Market and TECH; keep any remaining demonstration records `noindex` and out of `sitemap.xml`/`llms.txt`. Establish the first `verified` records from primary sources. **Estimated gain: +5–8 points** (primarily 数据一致性, 完整度, 内容深度 and AIO).
2. **[P0] Make verification state the single source of truth for all copy and UI.** Drive homepage/portal/collection/source/search counters, table badge classes, sidebar boundaries and meta descriptions from `entity.verification`; remove “210 sample records” and sample-only text from the 155 partial pages. **Estimated gain: +2–3 points.**
3. **[P1] Fix canonical schema and social metadata.** Replace `*.peptidesapi.co` collection URLs (246 occurrences) and visible subdomain labels with `https://peptidesapi.co/{portal}/{collection}/`; add `url` to entity `DefinedTerm` nodes; set `WebPage.about` to the entity/topic; provide distinct OG images for major page types. **Estimated gain: +1.5–2.5 points.**
4. **[P1] Deepen the 210-record database and reduce boilerplate.** Add record-specific scope, evidence limitations, buyer questions and related context to high-value entity pages; expand collection guides beyond 75–116 words; add inline citations to the 11 knowledge notes and replace generic homepage sources with record-level locators. **Estimated gain: +3–5 points** (内容深度, 原创性, SEO, AIO).
5. **[P1] Complete the E-E-A-T layer.** Add named authors/reviewers with credentials and an editorial-team page; publish a correction log on `/corrections/`; document any required adverse-regulatory disclosure; add external sources for Market and the remaining TECH records. **Estimated gain: +2–3 points.**
6. **[P2] Fix engineering drift and QA coverage.** Align `CollectionKey` with `sites`, retain article related links in `search-index.json`, add `astro check`/typecheck to CI, wrap the single unwrapped `/methodology/` table, and run rendered 320–390px overflow tests instead of relying on `body { overflow-x: hidden }`. **Estimated gain: +0.5–1.5 points.**
7. **[Launch gate] Resolve and verify the production domain only after fixes 1–2.** Once `peptidesapi.co` and canonical URLs resolve, re-run live header, redirect, sitemap, robots, form/API and mobile checks; this local build cannot certify production behavior. **Estimated gain: +2–4 points of verifiability once live.**

## 7. QA and Mobile-Overflow Note

- Static responsive review found viewport meta on 263/263 index pages, breakpoints at 980px and 760px, full-width collapse for record grids/fact rows/search results, `overflow-wrap:anywhere` on fact values, and `max-width:100%` images.
- Home, company-verification, declarations and collection-index tables are wrapped in `.table-scroll`; **`/methodology/` has the only unwrapped data table** (1 page), which is a narrow-screen compression/overflow risk.
- `body { overflow-x: hidden }` can conceal horizontal overflow rather than fix it. No rendered mobile measurement was possible because no Chromium/Playwright engine is available and installing one would write outside the permitted report file.

## 8. Production Gate

```text
STATUS: NOT PRODUCTION-READY

Blocking
- 55 sample records (35 internal-only / SRC-INTERNAL) remain indexable.
- 0 verified records; 155 partially_verified records still carry contradictory sample-only labels.
- Market has 0/10 externally sourced records; TECH has 8/21.
- 246 collection schema URLs use non-canonical subdomains.

Required before launch
- Replace or exclude all sample/internal-only records from sitemap and llms.txt.
- Unify verification-state copy/badges/meta with actual record state.
- Fix collection/entity schema URLs and add named E-E-A-T and correction disclosures.
- Deepen records and verify the custom domain and live render.
```

**Conclusion:** the platform shell, information architecture, metadata hygiene, machine-readable outputs and policy/trust pages are well developed, but this is still a local staging build with sample/internal-only data and unresolved schema/disclosure gaps. It should not be launched or presented as a production peptide intelligence database until the P0 data and labeling gates are closed.
