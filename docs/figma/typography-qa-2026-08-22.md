# Full-site typography QA — 2026-08-22

## Scope and method

- Figma file: `TrGTCJ4x9RT8mMaxQaY2G5`
- Figma canvas URL node: `108:2` (`Sub`); Main frame is on canvas `0:1`
- Primary locale and viewport: Korean, 1920px desktop
- Compared values: font family, size, weight, line height, letter spacing, alignment, rendered line count, and text content-box dimensions
- Browser source: local Chromium computed styles after `document.fonts.ready`
- Responsive regression: Korean and English at 1440, 1024, 768, and 390px

The Figma text nodes were matched automatically to routes by Figma page/frame names and project route/component names. Browser measurements use the content box rather than the padded outer box for buttons, chips, and badges.

## Automatic frame mapping and changes

| Route                   | Figma node  | Typography changes                                                                                                                             |
| ----------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `/ko/index`             | `108:6424`  | Shared header labels; hero support tracking; Business heading/body/chip styles; Cases heading/card typography; partner heading and description |
| `/ko/business-ax`       | `108:359`   | Shared Business step headings; eyebrow, application heading/body, details and links                                                            |
| `/ko/business-embedded` | `108:779`   | Shared Business step headings; eyebrow, capability and step copy                                                                               |
| `/ko/business-si`       | `108:1181`  | Shared Business step headings; eyebrow, application and step copy                                                                              |
| `/ko/solution-cubeon`   | `113:8493`  | Section headings, feature/module copy, structure and module-card text alignment                                                                |
| `/ko/solution-dataq`    | `113:9058`  | Feature labels, pipeline headings, standard titles and card typography                                                                         |
| `/ko/solution-factoryq` | `113:9526`  | Application heading, metadata labels and module typography                                                                                     |
| `/ko/solution-agentq`   | `113:9970`  | Module, pipeline, workflow and fit-card typography; mixed card-title alignment preserved by card position                                      |
| `/ko/solution-qdrive`   | `113:10398` | Feature, fit-card and impact typography and wrapping                                                                                           |
| `/ko/solution-evcp`     | `113:10797` | Case-card labels/headings and shared solution typography                                                                                       |
| `/ko/solution-traffic`  | `113:11164` | Feature/metric typography and incident/fit-card headings                                                                                       |
| `/ko/license-qt`        | `113:11455` | Support, portfolio and framework headings; support copy wrapping                                                                               |
| `/ko/license-toradex`   | `113:11682` | Benefit and application/why-card headings                                                                                                      |
| `/ko/license-visualon`  | `113:11879` | Application-card headings                                                                                                                      |
| `/ko/license-tuxera`    | `113:12037` | Application-card headings                                                                                                                      |
| `/ko/license-protopie`  | `113:12184` | Technology and industry headings                                                                                                               |
| `/ko/about`             | `113:12341` | Shared header, hero and company section typography                                                                                             |
| `/ko/company`           | `113:12516` | Timeline item text-box width and per-group mixed alignment                                                                                     |
| `/ko/references`        | `113:12671` | Metadata text-box alignment and More button weight                                                                                             |
| `/ko/location`          | `113:14253` | Shared header, hero and company section typography                                                                                             |
| `/ko/license-telit`     | `113:14382` | Application headings                                                                                                                           |

## 1920px result

Across the matched visible text:

- font family differences: 0
- font size differences: 0
- line-height differences: 0
- letter-spacing differences: 0
- rendered line-count differences: 0
- actionable text-alignment differences: 0
- one reported weight difference is a mixed-style false positive: the Company timeline `<li>` is regular while its nested emphasized phrase is semibold, matching Figma visually.

The remaining alignment records are structural comparison exceptions only: Figma exposes the internal text node, while the DOM candidate is the padded header button, contact link, chip, or numbered badge. Their visible typography matches; changing the outer control width/alignment would alter unrelated layout.

## Locale and responsive regression

The local Chromium audit visited all 21 routes in both locales at four widths: `21 × 2 × 4 = 168` checks.

| Viewports              | Locales | Document horizontal overflow | Visible text clipping | Uncontained viewport escape |
| ---------------------- | ------- | ---------------------------: | --------------------: | --------------------------: |
| 1440, 1024, 768, 390px | ko, en  |                            0 |                     0 |                           0 |

English Main case cards were the only real regression found by the audit. Their locale-only heights are now 600px desktop, 570px tablet, and 640px mobile, and the desktop panel calculation uses the same English height. Korean card geometry is unchanged.
The complete audit was rerun after resolving `108:2` as the `Sub` canvas. The current project still contains 21 localized page routes, and the repeated 168 browser checks finished with zero failures.

## Frames without a current page route

- `203:1879` `문의하기`
- `203:2035` `개인정보처리방침`

These are full 1920px Figma page frames, but there is no corresponding App Router `page.tsx` in the current project, so no implementation was changed or inferred for them.

`About Ocube` appears more than once in the Figma canvas (`113:12341`, `188:242`). The implemented `/[locale]/about` route remains matched to `113:12341`, which is the frame used by the existing route specification. The other occurrence is reported as a duplicate rather than silently remapped.

The `데이터 연결 화면 보기` through `업무 코파일럿 화면보기` frames are Cubeon preview/modal states, not standalone project routes. They remain associated with the Cubeon component and are excluded from page-route counts.

## Verification artifacts

- `tmp/figma-typography-expected.json`
- `tmp/local-typography-1920.json`
- `tmp/typography-audit-1920.json`
- `tmp/responsive-layout-audit.json`
- `tmp/collect-local-typography.mjs`
- `tmp/compare-typography.mjs`
- `tmp/verify-responsive-layout.mjs`

`npm run check` passes (Prettier, ESLint, TypeScript).
