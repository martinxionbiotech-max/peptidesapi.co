# Executive summary — peptidesapi.co

**Audit date:** 2026-12-17  
**Audit object:** local `site/dist` build; production domain `peptidesapi.co` was not resolving at audit time.  
**Build:** 263 HTML pages plus `404.html`; `verify` reports 262 indexable and 262 sitemap URLs.

## Overall position

| Area | Status |
|---|---|
| Four-database architecture | Preserved |
| Technical SEO | Pass on metadata, canonical, H1, internal links |
| Structured data | 263/263 pages have JSON-LD and BreadcrumbList; no syntax errors |
| Corporate transparency | Operator identity present; FDA Import Alert 66-79 now disclosed |
| Editorial independence pages | Added `/editorial-policy/` and `/conflict-of-interest/` |
| Data integrity | **BLOCKED for production**: 55 sample, 155 partially verified, 0 verified |
| Content depth | Knowledge notes strong at median 716 words; entity pages remain thin |
| Conversion | Contact roles and RFQ exist; RFQ API not live-tested in this round |

## Score

**76.1 / 100** (structure and trust layer strong; data status is the limiting factor).

## Most important findings

1. **FDA Import Alert 66-79 is confirmed on the official FDA page (checked 2026-12-17).** The page currently lists Sichuan Jisheng Biopharmaceutical Co., Ltd, entry date 10/15/2025, at No. 3 Jianye Road, Shizhong District, Leshan, Sichuan. The legal-name match is exact; the address wording differs from the platform address (No. 3 Jianye Avenue, High-tech Zone), so the address requires reconciliation. The disclosure is now on `/company-verification/#fda-import-alert`, linked from `/compliance/` and `/declarations/`.
2. **Sample records remain the main production blocker.** 55 records are `sample`; 35 are supported only by `SRC-INTERNAL`; no record is `verified`.
3. **Market is the weakest database.** 15 Market pages have 0 external source links; the manufacturer, site and supplier records are sample records.
4. **Entity depth is navigation-level.** Median words: data 177, research 149, tech 183, market 176; knowledge notes are 716.
5. **Stance coverage is uneven.** All 11 knowledge notes have `In our view`; the 18 collection guides do not, giving 11/29 editorial coverage (38%).
6. **Indexation policy needs review.** `/search/` is a 93-word utility page and sample records are indexable; keep the sample labels until a replacement decision is made.

## P0/P1 priority

- P0: replace sample records and internal-only sources; keep sample labels until a record-level public source exists.
- P0: review Market source coverage before presenting it as a supplier directory.
- P1: add source/scope detail to entity pages and stance to collection guides.
- P1: decide indexation for thin sample pages and `/search/`; keep `/admin/` noindex.
- P1: extend markdown sidecars and schema coverage where factually appropriate.
