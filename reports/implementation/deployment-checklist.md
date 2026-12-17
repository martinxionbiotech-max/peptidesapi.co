# Deployment checklist

- [ ] Confirm Cloudflare Pages project builds from repository root or `site`; current root wrapper builds and copies to `dist`.
- [ ] Confirm Node 22.23.4 is available in Cloudflare environment.
- [ ] Confirm latest deployment commit, not an older retry, is deployed.
- [ ] Connect `peptidesapi.co` DNS and `www` redirect; confirm HTTPS and `www` → apex 301.
- [ ] Verify `/editorial-policy/`, `/conflict-of-interest/`, `/company-verification/#fda-import-alert` return 200.
- [ ] Verify sitemap 262 URLs and `llms.txt` coverage live.
- [ ] Verify `robots.txt` points to `https://peptidesapi.co/sitemap.xml`.
- [ ] Smoke-test `/rfq/`, `/contact/` and the three role-based mailboxes.
- [ ] Do not treat sample records as production data; keep the sample labels until replaced.
- [ ] Check response headers (Content-Type, security headers) on the custom domain.
- [ ] Run Lighthouse on preview and custom domain after launch.
