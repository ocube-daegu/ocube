# Business SI Figma implementation spec

- Source: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=108-1181
- File key: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node: `108:1181` (`SII`)
- Build cases asset node: `108:1361`
- Reference frame: `1920 × 9802`

## Desktop geometry

| Section      |    Y | Height | Key geometry                                      |
| ------------ | ---: | -----: | ------------------------------------------------- |
| Hero         |    0 |   1080 | 64/82px title, centered copy, full-bleed image    |
| What we do   | 1080 |   4740 | 1280px grid; 487px intro + 78px gap + 715px cards |
| Applications | 5796 |   1101 | 3 × 2 grid, 18px gap, 264px cards                 |
| Build cases  | 6897 |   1325 | 3 columns, middle card offset by 50px             |
| Partners     | 8222 |    737 | two 280 × 120 logo marquee rows                   |
| Footer       | 8959 |    843 | shared site footer                                |

## Process cards

- Container: 715px wide, 30px horizontal gap between cards.
- Padding: 30px top/left/right and 50px bottom.
- Image stage: 655 × 370, `#eef2fa`, artwork contained without cropping.
- Card heights: 719, 719, 719, 719, 695, 719px.
- Title: 24px bold; body and detail rows: 18/24px.
- Progress: six 50 × 4px segments with 8px gaps; active segment follows scroll.

## Applications

- Section background: `#f5f6f9`; card background white; radius 8px.
- Grid: 1280px wide, three equal columns, two 264px rows, 18px gaps.
- Card padding: 40px; icon 32 × 32; title 24px bold; copy 18/24px.
- Cards: Financial Services, Enterprise Systems, Public Services, Energy & Charging,
  Smart Home & Display, Mobility Platforms.

## Build cases

- Section background: `#2962e7`; section height 1325px.
- Grid begins 100px below heading; 30px gaps; image stage 359 × 200px.
- Card heights: 511, 540, 511px; the middle card starts 50px lower.
- Cards reveal one by one when the grid enters the viewport.
- CTA: 230 × 60px, 100px below grid; hover must keep its arrow visible.

## Responsive interpretation

- Below 900px, fixed section heights become content-driven.
- Process intro stops being sticky; cards form one column; progress is hidden.
- Applications and projects form one column without offset.
- Hero copy uses fluid type and keeps Korean/English words intact.
- Artwork remains contained inside the `#eef2fa` image stage.

## Assets

- `public/assets/business-si/hero.png`
- `public/assets/business-si/step-01.png` … `step-06.png`
- `public/assets/business-si/application-01.png` … `application-03.png`
- `public/assets/business-si/application-enterprise.svg`
- `public/assets/business-si/project-case-01.png`: Financial SI (`108:1370`, `1536 × 1024px`)
- `public/assets/business-si/project-case-02.png`: ThinQ · webOS (`108:1406`, `362 × 272px`)
- `public/assets/business-si/project-case-03.png`: EV charging (`108:1441`, `362 × 272px`)
- Unreferenced legacy `case-02.png` and `case-03.png` files were removed.

## Completion check

- [x] Route, localized metadata, navigation, and sitemap resolve.
- [x] Desktop section heights and 1280px alignment match this spec.
- [x] All six process cards use contained artwork on `#eef2fa`.
- [x] Applications match the 3 × 2 Figma card structure.
- [x] Projects reveal sequentially and CTA arrow remains visible on hover.
- [x] Mobile layout has no fixed-height whitespace or horizontal clipping.
- [x] Browser screenshot has been compared with the Figma reference.
- [x] `npm run check` and `npm run build` pass.

## Visual QA

- 2026-08-26: Figma Applications frame `108:1310`의 실제 fill RGB `245, 246, 249` (`#f5f6f9`)를 재확인해 섹션 배경에 적용했다.

## 2026-09-01 project image replacement

- [x] Figma source images mapped individually to `108:1370`, `108:1406`, and `108:1441`.
- [x] Original `1536 × 1024px` PNG files downloaded without recreating or cropping them.
- [x] Local page returned HTTP 200 and referenced all three hashed project assets.
- [x] `npm run build` completed and generated both SI locale routes.
- [ ] Same-viewport browser capture comparison pending — the Windows sandbox failed while starting the browser runtime.

## 2026-09-02 project image verification

- [x] Figma node `108:1361`의 세 카드 이미지 레이어를 원본 이미지 묶음과 대조했다.
- [x] Financial SI 이미지는 기존 파일이 Figma 원본과 일치함을 확인했다.
- [x] ThinQ · webOS와 EV charging 카드를 현재 Figma 원본으로 교체했다.
- [x] 1440 × 1000 한국어 화면에서 세 이미지의 로딩, 순서, crop과 카드 배치를 재캡처했다.
- [x] 공용 Business 카드 레이아웃 회귀 테스트와 `npm run check`를 통과했다.

## 2026-09-02 project copy line breaks

- [x] 한국어 데스크톱에서 Financial SI 설명을 em dash 뒤에서 줄바꿈했다.
- [x] ThinQ 카드 제목은 `webOS` 뒤, 설명은 `기업용` 뒤에서 Figma와 동일하게 줄바꿈했다.
- [x] 1180px 이하에서는 고정 개행을 해제해 카드 폭에 따라 자연스럽게 흐르도록 유지했다.

Last updated: 2026-09-02
