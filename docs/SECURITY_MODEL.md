# Security Model — peptidesapi.co

## 1. Assets and classification

| Class | Examples | Access |
|---|---|---|
| Public | Published molecule/process records, public sources, platform pages | Anonymous |
| Registered | Saved searches, inquiry drafts | Authenticated registered user |
| Approved business contact | Restricted COAs, audit documents, quotations | Explicit grant + admin review |
| Internal | Raw submissions, supplier correspondence, review notes, credentials | Staff only |

The public site must never expose internal notes, customer contact data, restricted document URLs, API keys or admin endpoints.

## 2. Authentication and authorization

- Admin authentication uses an email + password hash (scrypt) and an HTTP-only, Secure, SameSite=Lax session cookie.
- Sessions are opaque random tokens hashed at rest with an expiry and revocation timestamp.
- Roles: `viewer`, `editor`, `reviewer`, `admin`. Permissions are explicit; UI hiding is not authorization.
- Every mutation checks `requireRole` and writes an `audit_log` row.
- Login responses do not reveal whether an email exists. An in-process limiter (10 login attempts per 15 minutes per IP, 5 RFQ submissions per hour per IP) is implemented for a single API instance; production needs a shared limiter store before running multiple replicas.
- No default production password. `scripts/create-admin.ts` requires an explicit env value and never prints it.

## 3. API controls

- Versioned base path `/api/v1`.
- Validate every body with a schema (types, lengths, enum values); reject unknown high-risk fields.
- Parameterised SQL only (`pg` placeholders); no string-concatenated queries.
- Cookie-authenticated mutations require an allowed browser Origin in addition to SameSite cookies; a dedicated CSRF token remains on the production hardening list.
- CORS allowlist only the four portal hosts; public read endpoints may be cacheable, admin endpoints are `no-store`.
- Rate limiting on login, RFQ submission and search; generic error messages.
- File uploads: type/size validation, malware scan in production, store outside web root in R2/S3, generate signed URLs with short expiry.
- Documents are served only through an authorization check; never expose R2 bucket paths directly.

## 4. Data protection

- RFQ data includes personal/business contact details; store in `rfqs`, restrict to staff, and define a retention period.
- Do not include contact details in public search indexes or sitemaps.
- Backups are encrypted at rest; restore tests are recorded.
- Logs redact passwords, tokens, Authorization headers, full contact records and document contents.
- Secrets belong in environment variables / deployment secret store; `.env.example` contains placeholders only.

## 5. Database and operational security

- Least-privilege database roles: `app_read`, `app_write`, `migrator`.
- `data_revisions` and `audit_log` are append-only; production app role has no DELETE grant.
- Row-level scoping for document permissions and RFQ access in the API.
- TLS required for database and HTTP; PostgreSQL not exposed publicly without firewall/VPC.
- Health endpoint reveals only liveness/version, not DB credentials or stack traces.
- Dependency scanning and `npm audit` in CI; update policy documented.

## 6. Threat model summary

| Threat | Control |
|---|---|
| Credential stuffing | Rate limit, generic errors, session revocation, optional MFA (future) |
| SQL injection | Parameterised queries, least privilege |
| Stored XSS in record text | Escape on render; allowlist markdown/sanitization |
| Document leakage | Visibility checks, signed URLs, no public bucket listing |
| Spam RFQs | Honeypot, rate limit, admin review state, no auto-supply promise |
| Fake/unverified claims | Review workflow, source links, explicit sample state |
| Scraped personal data | No contact scraping; official public business contacts only with source |
