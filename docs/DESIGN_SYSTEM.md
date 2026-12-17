# Design System — peptidesapi.co

## 1. Direction

A scientific reference platform, not a pharmaceutical marketing site. The visual language combines editorial publishing, laboratory notebooks and industrial process documentation:

- off-white paper ground, deep navy typography, restrained portal accents;
- hairline rules, table-led layouts and generous white space;
- large editorial serif display type with compact sans-serif interface text;
- diagrams and data, not stock photography;
- no gradients, glassmorphism, floating cards, decorative blobs or stock laboratory imagery.

## 2. Design tokens

```css
--paper: #eff2ef;
--paper-2: #f8f9f5;
--ink: #111c2a;
--ink-soft: #45535f;
--line: #c9d0cf;
--line-dark: #1d3344;
--navy: #0b1b2a;
--data: #155e9c;
--research: #0f6b64;
--tech: #9b5b22;
--market: #3d6b46;
--signal: #bc4f2f;
```

Tokens are defined once in `site/src/styles/global.css`; components use semantic variables. Portal accent is set on the portal shell via `--accent`.

## 3. Typography

- Display: `Iowan Old Style`, `Palatino Linotype`, `Noto Serif SC`, Georgia, serif.
- UI/body: `Inter`, `Helvetica Neue`, `PingFang SC`, `Noto Sans SC`, Arial, sans-serif.
- Mono: `IBM Plex Mono`, `SFMono-Regular`, Consolas, monospace.
- H1: 44–64px desktop, 32–40px mobile, tight leading, serif.
- H2: 24–30px serif; H3: 18–20px sans-serif/600.
- Body: 16–17px, 1.65 line height; small labels 11px uppercase tracked .12em.
- Never scale text below 12px for functional UI. Diagram labels are at least 20px in SVG coordinate space.

## 4. Layout

- Max width 1240px; full-bleed dark masthead/hero bands optional.
- 12-column editorial grid on desktop; single column below 760px.
- Tables are the primary data component: sticky header optional, hairline rows, tabular numerals, overflow contained in `.table-scroll`.
- Card grids are used only for navigation or record summaries, not for every block.
- Top-level portal navigation is a thin dark bar with DATA / RESEARCH / TECH / MARKET and utilities.

## 5. Portal character

| Portal | Accent | Character |
|---|---|---|
| Root | Navy + signal red | Platform overview, four-door navigation, global search |
| DATA | Data blue | Molecule cards, identifier tables, specification blocks, evidence stamps |
| RESEARCH | Research teal | Target/trial/publication relationship lists, timeline markers |
| TECH | Industrial copper | Process diagrams, material classification, equipment cards |
| MARKET | Market green | Company/supplier directory, region tags, procurement signal labels |

All portals share layout, typography and component primitives. Differences are restricted to accent, hero illustration and content modules.

## 6. Components

- `PortalShell`: masthead, portal tabs, secondary navigation, footer.
- `Hero`: editorial title, lead, metadata line, optional diagram.
- `EntityCard`: ID, type label, title, verification badge, one-line summary.
- `RecordHeader`: name, ID, status, reviewed/updated dates, source count.
- `FactGrid`: label/value pairs; values wrap, no truncation.
- `EvidenceList`: source name, type, date, external link, note.
- `RelationshipList`: grouped by portal with relation labels.
- `StatusBadge`: sample / verified / partially verified / unverified.
- `SearchPanel`: query, type filter, result count, result rows.
- `DiagramBlock`: SVG with figure caption, alt text and full-size link.

## 7. Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `footer`), one H1 per page.
- Visible `:focus-visible` outlines in the portal accent.
- Color is not the sole status signal: badges include text.
- Tables have `<caption>`, `<th scope>`, and readable fallback stacking on mobile where needed.
- All diagrams have a text alternative, caption and a direct SVG link.
- No motion beyond a fast opacity/translate transition; honour `prefers-reduced-motion`.
- Touch targets at least 40px high; mobile navigation is a plain disclosure panel.

## 8. Content presentation rules

- Never show a verification badge without a source count/last-verified line.
- Show `sample` as a visible stamp, not a hidden attribute.
- Distinguish `specification` from `batch result` in table headings and labels.
- Use "reference" for formula/molecular-weight values sourced from public databases.
- Empty fields render as "Not published" or are omitted; never fill gaps with plausible values.
