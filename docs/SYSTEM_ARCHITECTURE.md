# System Architecture — peptidesapi.co

## 1. Purpose

peptidesapi.co is a B2B peptide intelligence platform operated by Sichuan Jisheng Biopharmaceutical Co., Ltd. It is organized as four user-facing database portals over one shared data model:

| Portal | Host | Primary question |
|---|---|---|
| DATA | data.peptidesapi.co | What is the molecule, API product, specification or regulatory record? |
| RESEARCH | research.peptidesapi.co | What research, targets, trials, publications and patents exist? |
| TECH | tech.peptidesapi.co | How is the peptide made, with which materials, equipment and analytical methods? |
| MARKET | market.peptidesapi.co | Who makes or supplies it, and what public commercial signals exist? |

The root domain `peptidesapi.co` is the platform entrance. It explains the four databases, provides global search and routes visitors into the correct portal. It is not a supplier catalogue.

The platform does not claim that a record is verified unless a source and verification state support it. Scientific identity, commercial availability, regulatory status and procurement demand are separate facts.

## 2. Architectural principles

1. **One entity, one identity.** A molecule has one `MOL-...` record. Four portal pages are views over the same record, not four copies.
2. **Evidence before volume.** A small traceable dataset is more valuable than a large unverified catalogue.
3. **Static-first public pages.** Public database pages are pre-rendered HTML. Search and filtering enhance them; they are not required to read the record.
4. **One backend, four experiences.** The four portal applications share the API, taxonomy, source registry, entity IDs and revision history.
5. **Human review for high-risk facts.** Regulatory status, GMP claims, batch results, patent status and supplier claims require an explicit review state.
6. **No invented commerce.** No fake prices, ratings, reviews, stock, lead times, certifications or purchase orders.

## 3. Runtime topology

```
Browser
  │  HTTPS
  ▼
Cloudflare edge (Pages + Pages Functions / Workers)
  ├── peptidesapi.co            → Astro static root pages
  ├── data.peptidesapi.co       → /data/*  (host rewrite)
  ├── research.peptidesapi.co   → /research/*
  ├── tech.peptidesapi.co       → /tech/*
  └── market.peptidesapi.co     → /market/*
          │
          ├── static search index + HTML + SVG
          └── /api/* (rewrite / proxy) → API service
                                              │
                         ┌────────────────────┴────────────────────┐
                         ▼                                         ▼
                  PostgreSQL 16                       Cloudflare R2 / S3-compatible object store
                  - entities, relationships            - documents, COAs, media
                  - evidence, revisions                - signed/restricted access
                  - users, sessions, RFQs
                         │
                  Managed PostgreSQL provider (Neon, Supabase, RDS, etc.)
```

The public front end is a single Astro build in `site/`. A Cloudflare Pages Function reads the request hostname and rewrites subdomain paths to the matching portal prefix. This keeps one deployment, one sitemap generator and one design system while preserving four distinct subdomain experiences.

The API is a separate TypeScript service in `api/`. It owns authentication, write operations, restricted document metadata and RFQ handling. Public reads can be exported to static JSON at build time; the API is still the source of truth.

## 4. Repository layout

```
peptidesapi.co/
├── docs/                         architecture, schema, taxonomy, security, SEO, deployment
├── site/                         Astro 7 + TypeScript public front end
│   ├── functions/_middleware.js  host-to-portal rewrite for Cloudflare Pages
│   ├── public/assets/            SVG diagrams, brand marks and illustrations
│   └── src/
│       ├── data/                 typed seed data, portals, search index
│       ├── layouts/              Base layout, metadata, JSON-LD
│       ├── components/           navigation, records, tables, diagrams
│       ├── pages/                root, portal, collection, record and search routes
│       └── styles/               single design-system stylesheet
├── database/
│   ├── migrations/0001_init.sql  canonical PostgreSQL schema
│   └── seed.sql                  deterministic sample records
└── api/
    ├── src/                      Hono + pg service, auth and admin endpoints
    └── scripts/                  migrate, seed and create-admin utilities
```

## 5. Front-end routing

| Route | Purpose |
|---|---|
| `/` | Platform homepage and four database entry points |
| `/data/`, `/research/`, `/tech/`, `/market/` | Portal homepages with domain-specific navigation |
| `/data/molecules/` etc. | Collection indexes |
| `/data/molecules/MOL-000001/` etc. | Entity detail pages, pre-rendered |
| `/search/` | Global search across all public entity types |
| `/about/`, `/sources/`, `/contact/` | Platform explanation, source policy and inquiry path |

On `data.peptidesapi.co`, `/` resolves to `/data/`; `/molecules/` resolves to `/data/molecules/`. The same rewrite applies to the other three hosts. Local development uses the path form.

## 6. Data architecture

The canonical record is `entities` plus typed satellite tables. Every entity has:

- a stable public ID (`MOL-`, `API-`, `MAT-`, `PROC-`, `EQP-`, `MFR-`, `SITE-`, `TRIAL-`, `PUB-`, `PAT-`, `DOC-`, `REG-`, `TGT-`, `RFQ-`),
- a collection and portal ownership,
- a verification state and review state,
- a source list,
- relationships to other entities,
- a revision history.

The public pages show the same record in different views. `MOL-000001` is displayed on DATA as a molecule, on RESEARCH as a research subject, on TECH as a synthesis target and on MARKET as a supplier category. The record is not copied.

## 7. Search

Phase 1 uses a build-time JSON search index for the public site and PostgreSQL full-text search for the API/admin. Search results include entity type, ID, name, short description, verification state and the best portal link. Similar names are never merged automatically: a duplicate suggestion is a review task, not an automatic overwrite.

## 8. Security boundaries

- Public: published records, public sources, platform pages.
- Registered: saved searches, inquiry drafts (future).
- Approved business contact: restricted documents and quotations after review.
- Internal: raw submissions, supplier correspondence, audit notes.

Authentication uses an HTTP-only session cookie and role-based checks in the API. Secrets live only in environment variables or the deployment secret store. See `SECURITY_MODEL.md`.

## 9. Phase 1 scope

Delivered in this repository:

- the ten architecture/design/operations documents;
- a working Astro public foundation with root and four portal homepages;
- sample entity records across all four databases with cross-database links;
- global public search over the sample records;
- original SVG diagrams for the core manufacturing and platform concepts;
- PostgreSQL schema and sample seed;
- API skeleton for health, auth, entity reads and admin mutations;
- build/test/deployment configuration.

Not claimed in Phase 1: live production DNS, verified commercial supplier data, production PostgreSQL credentials, a complete document vault or automated scientific ingestion. Those are Phase 2+ deliverables and require owner-authorised data and credentials.

## 10. Key decisions

| Decision | Rationale |
|---|---|
| One Astro app + host rewrite | One build, consistent navigation and no duplicated SEO logic; subdomains remain distinct user experiences. |
| Static-first public pages | Crawlability, speed and low operating cost; no client-side dependency for record content. |
| PostgreSQL + versioned SQL migrations | Relational integrity for entities, sources and relationships; easy managed hosting. |
| Separate API service | Write paths, auth and document permissions stay out of the static build. |
| Build-time sample index | Public search works without exposing admin API; production can replace it with API search. |
| Explicit `sample` verification state | Seed records are useful for layout and workflow tests without pretending to be verified facts. |
