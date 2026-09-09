# Solution QData Figma visual QA

- Source: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=113-9102
- File key: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node: `113:9102` (`Overview`)
- Route: `/ko/solution-dataq`, `/en/solution-dataq`
- Reference viewport: `1920 × 977`

## Overview card icons

| Card                         | Figma node | Asset                      | Display size |
| ---------------------------- | ---------- | -------------------------- | -----------: |
| Data and system connectivity | `339:1501` | `overview-connect.png`     |      56 × 56 |
| Data standardization         | `339:1503` | `overview-standardize.png` |      56 × 56 |
| AI-ready data                | `339:1507` | `overview-ready.png`       |      56 × 56 |
| Analytics and services       | `339:1509` | `overview-service.png`     |      60 × 60 |

## Visual QA

- Figma geometry: `#f5f6f9` section, 150px vertical padding, 80px heading-to-grid gap, 1280 × 362 grid, 625 × 169 cards, 30px column and 24px row gaps, 40px card padding, 8px radius.
- 수정 전: the Overview cards used the shared simplified SVG icon set.
- 수정 후: the four exact Figma image fills are scoped to Overview; the existing shared SVG set remains on the Ideal Use Cases section.
- Local desktop measurement: section height 977–978px due to browser subpixel rounding, grid top 465–466px, card size 625 × 169px, and icon sizes match the Figma node.
- 의도된 차이: localized text continues to use the project dictionaries.
- Responsive regression: 1024px, 768px, and 390px have no horizontal overflow; existing inferred tablet/mobile layout remains unchanged because the Figma node provides only a desktop frame.

## Ideal Use Cases visual QA (`113:9466`)

- Source: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=113-9466
- Reference viewport: `1920 × 937`; state: section fully revealed.
- Figma geometry: blue `#2962e7` section, 150px vertical padding, 100px heading-to-grid gap, 1280 × 362 grid, 625 × 169 cards, 30px column and 24px row gaps, 40px card padding, and 8px radius.
- 수정 전: the cards reused the shared simplified SVG icons also used by other solution pages.
- 수정 후: the four exact Figma image fills are scoped to QData Ideal Use Cases and displayed at 56 × 56px inside the existing 72px tiles.
- Assets: `fit-data-readiness.png` (`339:2229`), `fit-network-link.png` (`339:2372`), `fit-secure-network.png` (`339:2235`), and `fit-document-search.png` (`339:2237`).
- Local desktop measurement: section height 937–938px due to browser subpixel rounding, grid top 425–426px, card size 625 × 169px, and icon size 56 × 56px.
- 의도된 차이: localized card copy continues to use the project dictionaries.
