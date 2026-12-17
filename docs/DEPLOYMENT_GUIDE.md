# Deployment Guide — peptidesapi.co

## 1. Local prerequisites

- Node.js 22+, npm 10+.
- PostgreSQL 16 for API/admin and migrations.
- A `.env` file copied from `api/.env.example` with placeholders replaced locally. Never commit `.env`.

## 2. Public front end

```bash
cd site
npm install --registry=https://registry.npmjs.org/
npm run build
npm run verify
npm run preview
```

The static build is `site/dist`. Local preview uses path routes (`/data/`, `/research/`, `/tech/`, `/market/`). Production hostnames map to the same build through `site/functions/_middleware.js`:

| Host | Rewrite |
|---|---|
| peptidesapi.co | `/` |
| data.peptidesapi.co | `/data/*` |
| research.peptidesapi.co | `/research/*` |
| tech.peptidesapi.co | `/tech/*` |
| market.peptidesapi.co | `/market/*` |

### Cloudflare Pages

- Preferred Root directory: `site` — keeps `site/functions/_middleware.js` next to the Pages project.
- Build command: `npm run build`
- Output directory: `dist`
- Node version: 22.23.4 (`.nvmrc`, `.node-version` and `engines.node` in `site/package.json`)
- Add `peptidesapi.co`, `www.peptidesapi.co` and the four subdomains as custom domains on the same Pages project. The Pages Function rewrites subdomain requests; do not create four separate Pages projects unless the architecture changes.
- Verify `www` redirects to the bare domain (middleware handles this).

**Build fails with `/opt/buildhome/repo/package.json` ENOENT:** the Cloudflare project is building from the repository root instead of `site/`. Set Root directory to `site` (not `/site` and not blank), keep Build command `npm run build`, and keep Output directory `dist`.

If the platform project is fixed to the repository root and the Root directory field cannot be changed, the repository now has a fallback: root `package.json` runs `site` install/build and copies `site/dist` to root `dist`; root `functions/_middleware.js` mirrors `site/functions/_middleware.js`. Both build modes must keep the two middleware files in sync. Do not create a root `package.json` that only runs `astro build` without the copy step — Cloudflare would look for a root `dist` that does not exist.

## 3. Database

```bash
# Example local role/database (use your own credentials in real environments)
createdb peptidesapi
psql peptidesapi -f database/migrations/0001_init.sql
psql peptidesapi -f database/seed.sql
```

Production:

1. Provision managed PostgreSQL with TLS and restricted network access.
2. Run the migration as the migrator role.
3. Store `DATABASE_URL` in the API secret store; never in the repo.
4. Run a restore test into a separate database before launch and quarterly thereafter.
5. Backups: daily automated snapshots with 14–35 day retention; document RPO/RTO.

## 4. API service

```bash
cd api
npm install --registry=https://registry.npmjs.org/
npm run migrate
npm run seed
ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run create-admin
npm run dev
```

Production options:

- Node 22 service on a managed container/host with `DATABASE_URL` and `SESSION_SECRET`.
- Or port the same Hono routes to Cloudflare Workers with a PostgreSQL driver (Hyperdrive) when the hosting decision is final.
- Expose only `/api/v1/*`; set CORS to the five portal hosts; require HTTPS and secure cookies.
- `/api/v1/health` is public and returns `{ ok, service }` only.

## 5. Environment variables

See `api/.env.example`. Required in production:

- `DATABASE_URL`
- `SESSION_SECRET` (32+ random bytes)
- `ADMIN_EMAIL`, `ADMIN_PASSWORD` only for the one-time create-admin command (do not keep in runtime env)
- `CORS_ORIGINS`
- `PUBLIC_API_URL` (front-end build variable, e.g. `https://api.peptidesapi.co/api/v1`; defaults to `/api/v1` for local same-origin development)

## 6. DNS and launch checklist

- [ ] DNS A/AAAA/CNAME records for root and four subdomains.
- [ ] TLS certificates issued (Cloudflare automatic).
- [ ] `www` 301 to apex.
- [ ] `robots.txt` and sitemap reachable on every host.
- [ ] API health check, login rate limit and admin endpoint smoke tests.
- [ ] `npm run verify` on a clean clone.
- [ ] Replace `sample` records or keep them out of production sitemap/index.
- [ ] Confirm no secrets, customer data or restricted documents in public build.

## 7. Backup and recovery

- Database: managed automated snapshots + weekly logical dump; restore test monthly.
- R2 documents: object versioning and lifecycle policy; access only via signed URLs.
- Source: Git repository with protected main branch and reviewed changes.
- Recovery order: database restore → API env check → R2 credentials → Pages deploy → smoke tests.
