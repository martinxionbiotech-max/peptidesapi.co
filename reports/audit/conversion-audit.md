# Conversion audit — peptidesapi.co

## Contact channels

Three role-based mailboxes are published on `/contact/`, in the footer and in Organization `contactPoint` schema:

- `info@peptidesapi.co` — general information, editorial questions, sources, record corrections, partnerships
- `sales@peptidesapi.co` — commercial and RFQ enquiries
- `admin@peptidesapi.co` — administration, privacy and legal requests

`/rfq/` directs commercial inquiries to sales; legal and privacy pages direct requests to admin; correction pages direct requests to info.

## RFQ

- `/rfq/` page exists (245 words) with a structured form; `forms` count in the build is 4 including admin/login.
- The site includes a public RFQ API path and admin review queue from the existing implementation.
- Backend persistence and submission were not exercised against a production endpoint in this audit; no submission success is claimed.
- Required improvements: verify molecule/API/CAS auto-population against the live client, test spam/rate-limits in a controlled environment, and confirm notification workflow and privacy disclosure on the live deployment.

## B2B conversion observations

1. The platform avoids an aggressive sales page and keeps records as intelligence, which matches the intended positioning.
2. Contact roles are clear; the next improvement is a contextual CTA on entity pages that carries the entity ID into the RFQ.
3. `/search/` is thin (93 words); it is a search utility, not a conversion page, but should have a clear route back to collections.
4. Do not add fake urgency, stock, price or supplier claims to increase conversion.
