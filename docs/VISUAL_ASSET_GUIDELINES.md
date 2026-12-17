# Visual Asset Guidelines — peptidesapi.co

## 1. Asset system

All visual assets are original, editable and versioned in `site/public/assets/`.

```
public/assets/
  brand/            logo, wordmark, favicon
  icons/            small interface glyphs
  illustrations/    portal-specific editorial illustrations (SVG)
    data/ research/ tech/ market/
  diagrams/         process and concept diagrams (SVG)
    manufacturing/ purification/ analytical/ equipment/ materials/ supply-chain/
  molecular/        only validated molecular structure references
  equipment/        equipment illustrations
  backgrounds/      restrained line-pattern backgrounds
```

Every asset has a registry row in `site/src/data/media.ts` (or production `media_assets`): asset ID, filename, portal, related entity, type, description, source/generation method, licence, creation date, review status and alt text.

## 2. SVG rules

- Prefer hand-authored SVG with reusable symbols and CSS variables.
- Set `viewBox`, `role="img"`, `aria-labelledby` and a `<title>`/`<desc>`.
- Use consistent stroke widths (1.5px at 1000×600), rounded joins and a limited palette.
- Diagram canvas at least 1000×600 for process flows; labels 20–24px in SVG coordinates.
- Use `<text>` for labels; avoid text baked into paths.
- Use arrows/markers with accessible labels and a legend where the meaning is not obvious.
- Do not use raster screenshots of diagrams.
- Check at 1440, 768 and 390px: no page overflow; diagrams remain readable or scroll within a labelled region.

## 3. Scientific accuracy

- Molecular structures must come from validated chemical data and a named source. Never invent a structure or use AI-generated molecular imagery as an authoritative representation.
- A conceptual process diagram is labelled **Conceptual workflow — not a validated manufacturing instruction**.
- Generic equipment drawings are schematic; they must not be branded as a specific vendor's model.
- No false manufacturer logos, certifications, awards or regulatory seals.
- No malformed atoms, impossible bonds, duplicated nodes or nonsensical labels.
- When a structure is unavailable, show a text identifier block rather than a decorative molecule.

## 4. Illustration direction

- Technical line work, isometric industrial forms, layered geometric compositions.
- Limited palette: ink, paper, portal accent, one highlight.
- No generic AI laboratory photography or random stock imagery.
- Each illustration must have a communication purpose; avoid near-duplicates.

## 5. Phase 1 diagrams

| File | Purpose |
|---|---|
| `diagrams/manufacturing/spps-overview.svg` | Solid-phase synthesis cycle from resin to cleaved peptide |
| `diagrams/purification/rp-hplc-workflow.svg` | Crude peptide to purified fraction workflow |
| `diagrams/manufacturing/api-production-overview.svg` | Raw material → synthesis → purification → QC → release |
| `diagrams/supply-chain/peptide-value-chain.svg` | Molecule / API / material / equipment / manufacturer relationship |
| `illustrations/tech/peptide-synthesis-vessel.svg` | Editorial schematic of a synthesis vessel |
| `illustrations/research/target-landscape.svg` | Abstract target–peptide relationship map |
| `illustrations/market/supply-network.svg` | Abstract regional supply-network diagram |
| `illustrations/data/molecular-record.svg` | Editorial identity-card illustration |

## 6. Review checklist

- [ ] SVG parses and renders at desktop and mobile widths.
- [ ] `<title>` and `<desc>` present; alt text is meaningful.
- [ ] Text is legible at rendered size; no CJK/English mixing in English-only assets.
- [ ] No fabricated structure, vendor logo or certification.
- [ ] Filename follows the registry; no duplicate visual.
- [ ] Caption/credit and review status recorded.
