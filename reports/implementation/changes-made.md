# Changes made — 2026-12-17 deep audit and P0 work

## Audit artifacts

- Added `reports/audit/` executive summary and eight audit reports.
- Added `reports/seo/route-inventory.csv`, `keyword-map.csv`, `sitemap-audit.csv`, `indexation-recommendations.csv`, `schema-validation.md`, `internal-link-audit.csv`.
- Added `reports/implementation/` test results, unresolved issues and deployment checklist.
- Added policy docs: `docs/CONTENT-GUIDELINES.md`, `docs/DATA-VERIFICATION-POLICY.md`, `docs/EDITORIAL-INDEPENDENCE.md`, `docs/SEO-AND-AIO-STANDARDS.md`, `docs/CONTENT-PLAN.md`.

## P0 corporate transparency changes

- Added verified FDA Import Alert 66-79 record to `site/src/data/company.ts`.
- Added neutral disclosure section `/company-verification/#fda-import-alert` with source date, entry date, address wording difference, product categories and scope limits.
- Linked the FDA record from `/compliance/` and `/declarations/`.
- Created `/editorial-policy/` and `/conflict-of-interest/` pages.
- Added both pages to footer, sitemap and `llms.txt`.

## Prior fixes in this session

- Removed duplicate Teriparatide record (`MOL-000050`); retained `MOL-000002`.
- Corrected `llms.txt` “Independent” wording and “Sample records” section label.
- Added role-based contact mailboxes (`info@`, `sales@`, `admin@`) with corresponding roles.
- Updated sitemap `lastmod` to use entity/article dates where available; static review pages use review date.
- Added root Cloudflare build wrapper and Node version pin.

## Not done in this change set

- Did not replace the 55 sample records or the 35 internal-only records.
- Did not mark Market records as verified.
- Did not add ChemicalSubstance/Product schema to sample records.
- Did not deploy or change DNS.
