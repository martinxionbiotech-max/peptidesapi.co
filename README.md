# peptidesapi.co — Global Peptide API Intelligence Platform

B2B peptide intelligence platform operated by Sichuan Jisheng Biopharmaceutical Co., Ltd., built as four connected databases over one shared entity model:

| Portal | Host | Role |
|---|---|---|
| DATA | data.peptidesapi.co | Molecules, API products, modifications, regulatory records |
| RESEARCH | research.peptidesapi.co | Targets, publications, clinical trials, patents |
| TECH | tech.peptidesapi.co | Processes, materials, equipment, analytical technologies |
| MARKET | market.peptidesapi.co | Companies, sites, procurement signals |

## Current phase

Phase 1 foundation plus Phase 2 DATA, Phase 3 TECH and Phase 5 MARKET data slices. The repository now contains:

- ten required architecture/design/operations documents in `docs/`;
- an Astro 7 public front end in `site/` with root homepage, four portal homepages, collection indexes, record pages, global search, sources/about/contact and an internal admin page;
- 210 records across all four databases, with cross-database links and explicit `sample` verification state;
- eleven source-linked editorial knowledge notes in `/knowledge/`;
- original SVG diagrams and editorial illustrations in `site/public/assets/`;
- a PostgreSQL schema (46 tables) with migrations 0001–0004 and a deterministic sample seed;
- a TypeScript Hono API with health, auth, public reads, admin record updates, metadata editing, source/relationship links, duplicate candidates, revision history and RFQ review;
- build and verification scripts.

Sample records are demonstration records. They must be replaced by reviewed, source-linked records before production publication.

## Quick start

### Public site

```bash
cd site
npm install --registry=https://registry.npmjs.org/
npm run build
npm run verify
npm run preview
```

The site is built as one Astro static project. Cloudflare Pages middleware in `site/functions/_middleware.js` maps the four subdomains to portal paths. Local preview uses `/data/`, `/research/`, `/tech/` and `/market/`.

### Database

```bash
createdb peptidesapi
psql peptidesapi -f database/migrations/0001_init.sql
psql peptidesapi -f database/migrations/0002_quality_documents.sql
psql peptidesapi -f database/migrations/0003_methods_suppliers.sql
psql peptidesapi -f database/migrations/0004_duplicate_search.sql
psql peptidesapi -f database/seed.sql
```

### API

```bash
cd api
cp .env.example .env
npm install --registry=https://registry.npmjs.org/
npm run migrate
npm run seed
ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run create-admin
npm run dev
```

See `docs/DEPLOYMENT_GUIDE.md` for Cloudflare, PostgreSQL, R2 and environment details.

## Repository map

```
docs/                     required architecture and operations documents
site/                     Astro public front end + Pages middleware
database/migrations/      canonical PostgreSQL schema
database/seed.sql         sample seed records
api/                      Hono + PostgreSQL API, auth and scripts
PROJECT_TASKS.md          delivery checklist
PROJECT_LOG.md            implementation log
QA_REPORT.md              verification results
```

## Boundaries

- No fabricated CAS numbers, sequences, molecular structures, certificates, approvals, batch results or supplier capabilities.
- A product specification is not a batch COA result.
- A regulatory guidance/filing record is not an approval.
- A clinical trial registration is not proof of efficacy.
- A patent record is not a legal-status or freedom-to-operate conclusion.
- A procurement signal marked `inferred_opportunity` is not a purchase order.
- No live DNS or production credentials are changed by this repository.
