# Test results — 2026-12-17

## Build / verify

Status: **PASS**

```json
{
  "htmlPages": 263,
  "indexable": 262,
  "sitemapUrls": 262,
  "searchRecords": 221,
  "forms": 4,
  "noindexCount": 1,
  "errors": []
}
```

- Static build completed: 264 pages including 404.
- New routes `/editorial-policy/` and `/conflict-of-interest/` built.
- Sitemap has 262 URLs; `llms.txt` includes the new routes.
- No broken internal links reported by `verify`.

## Metadata

- Title >60: 0; description outside 140–155: 0.
- Duplicate title / description / canonical: 0 / 0 / 0.
- H1 not exactly one: 0.
- Canonical missing: 0.

## Data checks

- Duplicate CAS / PubChem CID / InChIKey / UniProt: 0 after removing duplicate Teriparatide.
- 210 entities, 224 relationships, 112 molecule rows, 43 target rows.
- 55 sample, 155 partially_verified, 0 verified; 35 internal-only.

## Manual / browser checks

- 390px `/contact/` and `/`: no horizontal overflow (`scrollWidth == innerWidth`).
- Knowledge cards at 1440px and 390px: card flex layout fills final rows; no overflow.
- FDA page was fetched from `accessdata.fda.gov` and parsed locally; exact entry text was read on 2026-12-17.

## Not run

- Production HTTP status, live RFQ API submission, Lighthouse and live Core Web Vitals: no production domain credential/connection in this environment. Do not claim live success.
