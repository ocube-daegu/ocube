# Use Cases (`references.html`)

## Source

- Figma URL: `https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=113-12671`
- File key: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node ID: `113:12671`
- Reference frame: `1920 × 4524`
- Content source: `demo/src/app/(site)/references/page.tsx`, `demo/src/app/(en)/en/references/page.tsx`, `demo/src/data/refs.ts`, `demo/src/data/refs.en.ts`

## Layout mapping

| Section  | Figma                                                                  | Implementation                                  |
| -------- | ---------------------------------------------------------------------- | ----------------------------------------------- |
| Hero     | `1920 × 1080`, 40% black overlay, centered copy                        | Shared `SubpageHero`, shared company hero asset |
| Cases    | `y=1080`, `h=1791`, `1280px` container, `150px` vertical padding       | `casesSection`, `casesInner`                    |
| Heading  | `855 × 175`, eyebrow/title gap `12px`, copy gap `50px`                 | Shared `CompanySectionHeading`, `headingBlock`  |
| Filters  | `35px` high, `8px` gap, pill radius `50px`                             | `ReferenceCaseExplorer`                         |
| Cards    | Three columns, `18px` gap, card `316px`, radius `12px`, padding `30px` | `cardsGrid`, `caseCard`                         |
| Partners | `y=2868`, `h=813`, `150px` vertical padding                            | `partnersSection`                               |
| Logos    | Client row 5 columns, partner row 6 columns, each `120px` high         | `logoRows`, exact exported logo assets          |
| Footer   | `y=3681`, shared site CTA/footer                                       | Shared `CompanyPageFrame` / `SiteFooter`        |

## Type and color

- Primary blue: `#2962E7`
- Neutral section/card: `#F5F6F9`
- Card title: `24/29px`, bold
- Card body: `18/24px`, `#615D59`
- Section title: shared `48/60px`, bold

## Content and behavior

- [x] Korean and English hero content mapped from demo.
- [x] All 20 reference cases and their original order mapped from demo.
- [x] Industry filters update `aria-pressed`, reset pagination, and show an empty state.
- [x] Initial nine-card layout matches the Figma frame; “more” reveals the remaining demo cases.
- [x] Card grid reveals as one group; section headings remain static.
- [x] Customer and technology-partner logos use exact exported Figma assets.
- [x] `prefers-reduced-motion` disables reveal motion.

## Responsive inference

- Figma provides a desktop frame only. Tablet uses two card columns and three logo columns; mobile uses one card column and two logo columns while preserving the content order.

## Verification

- Figma geometry/context: recorded from `get_design_context` and `get_metadata`.
- Static export: `/ko/references.html` and `/en/references.html` generated; hero, case data, and partner section verified in output HTML.
- Local route: `/ko/references` returned HTTP 200 with hero, first case, and partner content.
- Browser DOM/computed-style and same-viewport screenshot comparison: blocked by the in-app browser trusted-path connection error; the local page was opened for manual inspection.
