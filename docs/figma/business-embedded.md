# Business Embedded — Figma implementation spec

- Source: `TrGTCJ4x9RT8mMaxQaY2G5`, node `108:779` (`Embedded`)
- Build cases asset node: `108:936`
- Reference viewport: 1920 × 9344
- Implementation route: `/[locale]/business-embedded`
- Reference font: Pretendard Variable

## Desktop geometry

| Section      | Figma geometry | Key implementation values                                                       |
| ------------ | -------------- | ------------------------------------------------------------------------------- |
| Hero         | 1920 × 1080    | Header 86; centered copy; support 24; title 64/82; black overlay 30%            |
| Capabilities | y 1080, h 678  | `#e7f0fc`; 150 vertical padding; 1280 content; three 406.67 × 205 cards; 30 gap |
| What we do   | y 1758, h 4734 | 1280 content; left 467; right 715; column gap 98; cards 30 apart                |
| Step cards   | width 715      | 30/30/50 padding; image frame 655 × 370; radius 8; title 24; body/details 18/24 |
| Build cases  | y 6492, h 1272 | `#2962e7`; heading top 150; grid top 425; three 406.67 columns; 30 gap          |
| Partners     | y 7764, h 737  | `#fafbfd`; heading top 150; two 120-high marquee rows; 280-wide cards; 24 gap   |
| Footer       | y 8501, h 843  | Reuse shared OCUBE footer                                                       |

## Type and spacing

- Eyebrow: 18px, semibold, `#2962e7` (white in inverse section).
- Section title: 48px / 60px, bold.
- Hero title: 64px / 82px, bold, three fixed desktop lines.
- Section body: 20px / 32px where specified.
- Step detail label/content: 18px / 24px, 8px inline gap, 12px row gap.
- Progress: six 50 × 4 segments, 8px gap; active segment `#2962e7`.
- Project cards: 24px padding; 358.67 × 200 image; 24px title; 18px body/list; check icon 24px.
- CTA: 230 × 60 pill; arrow remains visible in every state.

## Assets

- Hero, six engineering illustrations, and three project graphics are original Figma source assets.
- `project-case-01.png`: OTA update (`108:945`, source `1536 × 1024px`).
- `project-case-02.png`: AUTOSAR (`108:990`, source `1536 × 1024px`).
- `project-case-03.png`: Connected Service (`108:1025`, source `1536 × 1024px`).
- Unreferenced legacy `case-01.png` and `case-03.png` files were removed.
- Step 1 uses `contain` within the 655 × 370 frame; steps 2–5 use `cover`.
- Step 6 uses a 571 × 322 inner image with 42px horizontal and 24px vertical inset inside the 655 × 370 frame.
- Images are rendered with their Figma crop/aspect and descriptive localized alt text where meaningful.

## Responsive interpretation

No mobile frame was supplied. Desktop order and hierarchy are preserved; below 900px the sticky two-column process becomes a single column, capability/project cards stack, fixed line breaks relax, and marquees remain clipped without horizontal page overflow.

## Verification checklist

- [x] Desktop screenshots compared with Figma section exports (runtime viewport 1280 × 720; 1920 desktop values retained in CSS).
- [x] Hero typography and vertical centering checked from computed styles.
- [x] Capability/card widths, padding, gaps and radii checked from computed styles.
- [x] Step illustration fitting checked per card: step 1 contain, steps 2–5 cover, step 6 42/24 inset.
- [x] Six-step progress changes while scrolling.
- [x] Project CTA arrow remains visible on hover/focus.
- [x] Responsive rules remove fixed heights, stack cards, and prevent horizontal page overflow below 900px.
- [x] Korean and English routes render.
- [x] `npm run check` passes.
- [x] `npm run build` passes and exports both locales.

## 2026-09-01 project image replacement

- [x] Figma source images mapped to `108:945`, `108:990`, and `108:1025` individually.
- [x] Original `1536 × 1024px` PNG files downloaded without recreating or cropping them.
- [x] Local page returned HTTP 200 and referenced all three hashed project assets.
- [x] `npm run build` completed and generated both Embedded locale routes.
- [ ] Same-viewport browser capture comparison pending — the Windows sandbox failed while starting the browser runtime.

## 2026-09-02 project image verification

- [x] Figma node `108:936`의 세 카드 이미지 원본을 다시 추출해 로컬 에셋과 대조했다.
- [x] OTA와 Connected Service 이미지는 기존 파일이 원본과 일치함을 확인했다.
- [x] AUTOSAR 이미지를 현재 Figma 원본으로 교체하고 WebP·콘텐츠 해시를 갱신했다.
- [x] 1440 × 1000 한국어 화면에서 세 이미지의 로딩, 순서, crop과 카드 배치를 재캡처했다.
- [x] 공용 Business 카드 레이아웃 회귀 테스트와 `npm run check`를 통과했다.

Last updated: 2026-09-02
