# Solution Cubeon Figma implementation spec

- Source: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=113-8493
- Architecture preview modals: Figma nodes `113:14530`, `113:14537`, `113:14544`, `113:14551`, `113:14558`, `113:14578`, `113:14585`, `113:14592`
- File key: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node: `113:8493` (`Cubeon`)
- Reference frame: `1920 × 13439`
- Source of truth: Figma REST node geometry, rendered section PNGs, page image fills, and eight architecture preview sources.

## Desktop geometry

| Section           | Figma node            |     Y | Height | Key geometry                                                |
| ----------------- | --------------------- | ----: | -----: | ----------------------------------------------------------- |
| Hero              | `113:8494`–`113:8504` |     0 |   1080 | full-bleed image, 35% black overlay, 1280px copy container  |
| Product intro     | `113:8505`            |  1080 |   1323 | 150px vertical padding, 80px gap, 1280 × 736 dashboard      |
| Overview          | `113:8521`            |  2403 |    949 | `#f5f6f9`, 2 × 2 cards, 30px column / 24px row gap          |
| Features          | `113:8562`            |  3352 |   2163 | two 625px independent columns, 30px gap, 144px card stagger |
| Architecture      | `113:8679`            |  5515 |   3457 | 437px sticky intro + 715px cards, 98px gap                  |
| Product structure | `113:9003`            |  8972 |    991 | `#e7f0fc`, 2 × 2 cards, 625 × 196                           |
| Operating levels  | `113:8844`            |  9963 |    790 | `#f5f6f9`, three 407 × 203 cards                            |
| Deployment        | `113:8875`            | 10753 |    906 | three 406px columns with original illustrations             |
| Best fit          | `113:8903`            | 11659 |    937 | `#2962e7`, 2 × 2 white cards                                |
| Footer            | `113:8944`            | 12596 |    843 | shared site footer                                          |

## Type and spacing

- Hero eyebrow: 24px / 600; title: 64px / 82 / 700; description: 24px / 34.
- Section eyebrow: 18px / 500; title: 48px / 60 / 700; description: 20px / 32 / 500.
- Standard section padding: 150px top and bottom; content width: 1280px.
- Overview cards: 625 × 169; feature cards: 625px wide; architecture cards: 715px wide with 48px padding and 8px radius.
- Feature layout: left cards are 625 × 462 with 30px gaps; right cards are 625 × 466 and begin 144px below the first left card.
- The current Figma frame repeats `Data Foundation` three times in the left column and `Knowledge Intelligence` three times in the right column; the implementation preserves that source order without inferring replacement content.
- Standard card title: 24px / 29 / 700; body: 18px / 24 / 400.
- Primary blue: `#2962e7`; page: `#fafbfd`; pale blue: `#e7f0fc`; gray section: `#f5f6f9`.

### Card typography audit

| Element                        | Figma / computed DOM |
| ------------------------------ | -------------------- |
| Standard card title            | 24px / 29px / 700    |
| Feature card title             | 30px / 36px / 700    |
| Card body                      | 18px / 24px / 400    |
| Feature detail label           | 18px / 24px / 500    |
| Architecture emphasized prefix | 18px / 24px / 600    |
| Architecture tag               | 14px / 17px / 500    |
| Feature category badge         | 12px / 14px / 400    |

## Original assets

- `public/assets/solution-cubeon/hero.webp` — Figma image fill, 4096 × 2560; visually lossless web delivery derivative.
- `public/assets/solution-cubeon/dashboard.webp` — Figma image fill, 1653 × 951; web delivery derivative.
- `public/assets/solution-cubeon/module-icon.png` — Figma image fill, 60 × 60.
- `public/assets/solution-cubeon/overview-connect.png` — Overview card 1 icon, Figma node `324:960`, displayed at 56 × 56.
- `public/assets/solution-cubeon/overview-knowledge.png` — Overview card 2 icon, Figma node `324:962`, displayed at 56 × 56.
- `public/assets/solution-cubeon/overview-model.png` — Overview card 3 icon, Figma node `324:964`, displayed at 56 × 56.
- `public/assets/solution-cubeon/overview-execute.png` — Overview card 4 icon, Figma node `324:966`, displayed at 56 × 56.
- The Product Structure reference at node `113:8903` uses text-only cards; no decorative icon asset is rendered in that section.
- `public/assets/solution-cubeon/deployment-edge.png` — source 686 × 604, Figma display 182 × 160.
- `public/assets/solution-cubeon/deployment-on-premise.png` — source 674 × 674, Figma display 111 × 97.
- `public/assets/solution-cubeon/deployment-hybrid.png` — source 744 × 690, Figma display 152 × 134.
- `public/assets/solution-cubeon/data-connect-screen.png` — Figma image fill, 1672 × 941; data connection modal content.
- `public/assets/solution-cubeon/data-pipeline-screen.png` — Figma image fill, 1672 × 941.
- `public/assets/solution-cubeon/semantic-layer-screen.png` — Figma image fill, 1672 × 941.
- `public/assets/solution-cubeon/model-operations-screen.png` — Figma image fill, 1672 × 941.
- `public/assets/solution-cubeon/agent-operations-screen.png` — Figma-composed source group, 1280 × 746.
- `public/assets/solution-cubeon/workflow-orchestration-screen.png` — Figma image fill, 1672 × 941.
- `public/assets/solution-cubeon/governance-console-screen.png` — Figma image fill, 1672 × 941.
- `public/assets/solution-cubeon/work-copilot-screen.png` — Figma image fill, 1672 × 941.

## Architecture preview modals

| Element      | Figma node  | Figma value                      | Implementation value                  |
| ------------ | ----------- | -------------------------------- | ------------------------------------- |
| Overlay      | `113:14531` | 1920 × 1080, black 50%           | viewport fixed inset, black 50%       |
| Close button | `113:14532` | 48 × 48, top/right 30, radius 50 | 48 × 48, top/right 30, radius 50%     |
| Image mask   | per modal   | 1280px wide, radius 20           | card-specific aspect ratio, radius 20 |
| Source image | per modal   | card-specific scale and crop     | CSS custom properties per card        |

- Every architecture card opens its matching Figma screen in the shared modal.
- Background click, close button, and `Escape` close the modal; focus returns to the trigger and body scrolling is locked while open.
- Responsive modal width and close-button offsets below 900px are `추론` because the Figma source contains only a 1920px frame. The image frame also scales against available viewport height to prevent clipping on short screens.

| Card                         | Figma node  | Mask height |          Image scale | Right / bottom crop |
| ---------------------------- | ----------- | ----------: | -------------------: | ------------------: |
| Data connectivity            | `113:14530` |      777.95 |              118.16% |     -0.35% / -1.30% |
| Data pipelines               | `113:14537` |      790.00 |              118.75% |         -0.50% / 0% |
| Semantic layer               | `113:14544` |      758.18 |              118.75% |     -0.78% / -4.20% |
| AI model operations          | `113:14551` |      735.26 |              120.81% |     -0.94% / -8.18% |
| Specialist AI agents         | `113:14558` |      745.91 | 100% composed export |             0% / 0% |
| Workflow orchestration       | `113:14578` |      785.54 |              118.08% |         -1.27% / 0% |
| Unified monitoring and audit | `113:14585` |      773.81 |              118.50% |     -0.78% / -1.88% |
| Work copilot                 | `113:14592` |      774.81 |              117.01% |     -0.70% / -1.16% |

### Modal runtime DOM verification

At the available `1280 × 720` browser viewport, the height-constrained responsive state reported:

| Element      | Computed DOM rect                    |
| ------------ | ------------------------------------ |
| Overlay      | x 0 / y 0 / 1280 × 720               |
| Close button | x 1202 / y 30 / 48 × 48              |
| Image mask   | x 179.33 / y 80 / 921.33 × 559.98    |
| Source image | x 16.59 / y 34.89 / 1086.27 × 611.34 |

- The 1920px desktop CSS resolves to the Figma values: 1280 × 778 centered at x 320 / y 151, with the close button at x 1842 / y 30.
- Browser interaction verification: open button → dialog visible and body overflow hidden; `Escape` → dialog removed, overflow restored, focus returned to the trigger.
- All eight screen-view buttons were opened in card order; their dialog labels and image paths matched the mapping table, with no browser console errors.

## Responsive interpretation

- Figma provides only the 1920px desktop frame. Below 900px, fixed heights become content-driven.
- 1280px grids collapse to one column; sticky architecture navigation becomes a horizontal chip list.
- Hero retains a viewport-height presentation with fluid type, word-safe wrapping, and centered copy.
- Dashboard and deployment artwork use `object-fit: contain`; no source image is cropped.

## Completion check

- [x] Localized route, metadata, navigation, and sitemap resolve.
- [x] Desktop section geometry and 1280px alignment match the source frame.
- [x] All seven page-level Figma image fills are used without recreation; large raster fills use optimized delivery derivatives.
- [x] Architecture cards reveal progressively and the active module indicator follows scroll.
- [x] All eight architecture preview modals map to their Figma source image, mask ratio, and crop values.
- [x] Mobile layout has no horizontal overflow or fixed-height whitespace.
- [x] Browser screenshots have been compared with the Figma renders at matching widths.
- [x] `npm run check` and `npm run build` pass.

## Final computed DOM comparison

At a `1920 × 1080` browser viewport, the implementation reported the following section geometry. Values are local to the page frame and match the Figma source after subtracting the source frame origin.

| Section           | Figma top / height | DOM top / height |
| ----------------- | -----------------: | ---------------: |
| Hero              |           0 / 1080 |         0 / 1080 |
| Product intro     |        1080 / 1323 |      1080 / 1323 |
| Overview          |         2403 / 949 |       2403 / 949 |
| Features          |        3352 / 2163 |      3352 / 2163 |
| Architecture      |        5515 / 3457 |      5515 / 3457 |
| Product structure |         8972 / 991 |       8972 / 991 |
| Operating levels  |         9963 / 790 |       9963 / 790 |
| Deployment        |        10753 / 906 |      10753 / 906 |
| Best fit          |        11659 / 937 |      11659 / 937 |

- Hero copy DOM top: 359px; Figma top: 363px (4px optical correction).
- Desktop and 390px mobile document overflow: 0px.
- Mobile sections are content-driven; no section has hidden vertical overflow.

## Product Structure visual QA (`113:8903`)

- Route: `/ko/solution-cubeon` and `/en/solution-cubeon`.
- Reference viewport: `1920 × 937`; state: section fully revealed.
- Figma geometry: blue `#2962e7` section, 150px vertical padding, 100px heading-to-grid gap, 1280 × 362 grid, 625 × 169 cards, 30px column / 24px row gap, 40px card padding, 8px radius.
- 수정 전: cards rendered an extra 72px icon tile, shifting card copy from the Figma 40px left inset to 144px.
- 수정 후: Product Structure cards are text-only; title inset is 40px and section/card geometry matches the Figma node.
- 의도된 차이: eyebrow, heading, description, and localized copy continue to use the project dictionaries rather than replacing site content with Figma text.
- Responsive layouts remain content-driven and keep the existing tablet/mobile grid interpretation because the Figma source provides only the desktop frame.
