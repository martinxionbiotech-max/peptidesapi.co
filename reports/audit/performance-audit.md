# Performance and accessibility audit — peptidesapi.co

## Build output

- Static HTML build; no client-side JS bundle found under `dist/_astro` in the current build.
- One CSS bundle: `dist/_astro/Base.*.css` at approximately 18.5 KB.
- Total `dist` size approximately 6.0 MB.
- 263 HTML pages plus 404; static content is server-rendered at build time.

## Checks performed

- Mobile layout at 390px on `/contact/` and `/`: no horizontal overflow (`scrollWidth == innerWidth`).
- Contact role blocks and footer wrap into one/two-column layouts.
- 263 pages have viewport and meta coverage.
- One H1 per page; breadcrumbs present; skip link exists.
- No heavy JavaScript framework added.

## Not measured in this round

- Lighthouse / Core Web Vitals field data (LCP, INP, CLS) was not run in this environment.
- Live CDN headers, compression, image formats and cache headers require the production domain; `peptidesapi.co` was not resolving during the audit.
- Screen-reader walkthrough and full keyboard audit remain manual checks.

## Recommendations

1. Run Lighthouse against the Pages preview URL and repeat after custom-domain launch.
2. Keep the image set SVG/optimised; check that any future images have width/height and alt text.
3. Recheck contrast and focus states on new policy pages; do not add a JS framework for simple interactions.
4. Measure the RFQ form with keyboard and screen reader after the API is connected.
