# QFactory Figma implementation specification

- Figma file: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node: `113:9526`
- Route: `/[locale]/solution-factoryq`
- Reference frame: 1920 × 10610 px (footer continues below the frame)
- Content source: `demo/src/app/(site)/solution-factoryq/page.tsx`, English counterpart, and matching `demo/src/data/*` entries

## Shared rules

- Reuse the common `SolutionPage`, section heading, reveal, icon-card grid, header, and footer.
- Desktop content width is 1280 px; section horizontal alignment starts at x=320 in the 1920 px frame.
- Repeated overview, application, architecture, comparison, and fit content is rendered from dictionary arrays.
- Use the existing QData cube hero because the Figma image reference is identical.
- The intro tablet is exported directly from Figma group `113:9544` at 1280 × 735 px.
- Store the permanent export at `public/assets/solution-factoryq/dashboard.png`; do not substitute the similarly named demo operations image.
- The exported PNG already includes the 15 px dark bezel and 40 px outer radius, so use the common `SolutionDashboard` component with `frameIncluded` to avoid drawing a second frame.

## Section measurements

| Section          | Figma y | Height | Background                | Key layout                                         |
| ---------------- | ------: | -----: | ------------------------- | -------------------------------------------------- |
| Hero             |       0 |   1080 | image + 35% black overlay | centered 1280 px text frame                        |
| Intro            |    1080 |   1322 | `#fff`                    | heading, 80 px gap, 1280 × 735 dashboard           |
| Overview         |    2402 |    917 | `#f5f6f9`                 | 2 × 2 cards, 625 × 169, 30/24 px gaps              |
| Manufacturing AX |    3319 |   1586 | `#fff`                    | note + 3 × 2 cards, 415 × 418, 18 px gap           |
| Architecture     |    4905 |   2926 | `#fafbfe`                 | sticky 467 px copy + 715 px module list, 98 px gap |
| Why AI           |    7831 |    999 | `#fff`                    | 1280 × 384 comparison table, 64 px rows            |
| Ideal Use Cases  |    8830 |    937 | `#2962e7`                 | 2 × 2 white cards, 625 × 169                       |

## Typography and spacing

- Section eyebrow: 18/22, 500, `#2962e7`.
- Section title: 48/60, 700, approximately -0.96 px tracking.
- Section description: 20/32, 500; 50 px below title group.
- Application card: 40 px top, 30 px horizontal/bottom padding; 12 px radius.
- Overview and fit card icons: 72 × 72 px tile, 8 px radius, `#2962e7` at 10% opacity; inner icon 56 × 56 px.
- Applications heading title: 591 px text width and two 60 px lines.
- Applications note: 1280 × 61 px, 50 px radius, `#e7f0fc` background.
- Applications card detail area: two 354.67 × 101 px white blocks, 8 px radius, 20 px padding and 24 px vertical gap.
- Architecture module: 48 px padding, 8 px radius; label badge, 30 px title, 18/28 description, divider, and three detail rows.
- Architecture module label: 12/14 regular `#615d59` on `#f5f6f9`, 12 × 8 px padding and 50 px radius.
- Comparison table: three equal 426.67 px columns and six 64 px rows including the header; centered 18 px text, `thead th` has no border while `tbody th` and `td` use horizontal `#eee` borders only, `#f5f6f9` header and `#fafbfd` recommended column.

## Intro tablet asset mapping

| Purpose               | Figma node                  | Export                          | Implementation                            |
| --------------------- | --------------------------- | ------------------------------- | ----------------------------------------- |
| Complete tablet frame | `113:9544` (`Group 25`)     | PNG, 1280 × 735                 | `/assets/solution-factoryq/dashboard.png` |
| Application screen    | `113:9548` (`image 306`)    | image fill masked to 1254 × 710 | included in the complete export           |
| Lower screen overlay  | `113:9549` (`image 308`)    | image fill, 1037 × 142.15       | included in the complete export           |
| Bezel                 | `113:9550` (`Rectangle 16`) | 15 px `#1b222b`, radius 40      | included in the complete export           |

## Responsive behavior

- Below 900 px, fixed desktop heights are removed and sections become content-height.
- Card grids collapse to one column; application cards retain a readable minimum height.
- The architecture heading stops being sticky and moves above the module list.
- The comparison table remains structurally intact and can scroll horizontally on narrow screens.

## Completion checklist

- [x] Figma hierarchy, dimensions, fills, and typography extracted.
- [x] Korean and English content sourced from the matching demo page.
- [x] Existing shared solution UI, styles, reveal behavior, header, and footer reused.
- [x] Intro tablet image exported from Figma and matched to the exact 1280 × 735 group.
- [x] QFactory icon tiles, Applications cards, module labels/descriptions, comparison table and fit-card line breaks rechecked against the corresponding child nodes.
- [x] Repeated UI rendered from dictionary arrays.
- [x] Desktop and mobile styles implemented.
- [x] Runtime layout and generated route compared with the Figma reference.
- [x] `npm run check` passed.
- [x] `npm run build` passed.

## Overview icon QA

- Node: `113:9551`
- The four Overview cards use the exact masked Figma icon renders in card order:
  `overview-data-integration.png`, `overview-anomaly-detection.png`,
  `overview-predictive-quality.png`, and `overview-production-energy.png`.
- Each source asset is a 224 × 224 transparent PNG.
- The displayed icon size is 56 × 56 px inside the 72 × 72 px blue tile (`rgb(41 98 231 / 10%)`).
- Desktop geometry is verified against the 1920 × 917 frame; Korean and English layouts are checked at 1024, 768, and 390 px.

## Ideal Use Cases icon QA

- Node: `113:9910`
- Route: `/[locale]/solution-factoryq`
- Reference viewport: 1920 × 937 px.
- The four cards use exact 224 × 224 transparent PNG renders from Figma: threshold line, expert process, continuous line, and energy-intensive factory.
- The displayed icon size is 56 × 56 px inside the 72 × 72 px tile.
- The implementation preserves the 72 × 72 icon tile, 625 × 169 cards, 30 px column gap,
  24 px row gap, white cards, 8 px radius, and `#2962e7` section background.
- Korean and English layouts are regression-checked at 1024, 768, and 390 px.
