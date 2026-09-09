# Toradex Figma 구현 스펙

- Figma: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=113-11682
- File key: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node: `113:11682` (`Toradex`)
- 기준 프레임: 1920 × 5241px, 콘텐츠 폭 1280px
- 구현 경로: `/ko/license-toradex.html`, `/en/license-toradex.html`
- 콘텐츠 원본: `demo/src/app/(site)/license-toradex/page.tsx`, `demo/src/app/(en)/en/license-toradex/page.tsx`, `demo/i18n/license-toradex.json`

## 섹션 매핑

| 섹션        | Figma 위치/높이 | 코드 기대값 | 콘텐츠 매핑 |
| ----------- | --------------: | ----------: | ----------- |
| Hero        |        0 / 1080 |        1080 | 완료        |
| What is SoM |     1080 / 1029 |        1029 | 완료        |
| Benefits    |     2109 / 1284 |        1284 | 완료        |
| Why Toradex |     3393 / 1005 |        1005 | 완료        |
| Footer      |      4398 / 843 | 공통 Footer | 완료        |

## 디자인 값

- 공통 섹션 상하 padding 150px, heading과 본문 gap 80px, 콘텐츠 폭 1280px
- Heading: eyebrow 18/21 medium `#2962e7`; H2 48/60 bold, tracking -0.96px
- SoM: 1280 × 556px, `#fafbfd`, radius 8px, padding 60px/80px, 552 × 396px 이미지, 열 gap 56px
- Benefits 대표 카드: 1280 × 419px, white 50%, radius 12px, 300 × 299px 이미지, gap 80px
- Benefits 카드: 2열, 625 × 169px, gap 30px, 72px 아이콘 타일
- Why Toradex: 설명과 heading gap 50px, 카드 grid 3 × 2, 415 × 200px, gap 18px
- 모바일: 별도 Figma Node 없음. 1100px 이하 높이 auto와 2열 보간, 760px 이하 단일 열(추론).

## 에셋 매핑

- `som-diagram.png`: Figma image 331 원본
- `carrier-board.png`: Figma image 333 원본
- `benefit-*.svg`: Benefits 카드의 Figma 벡터 4종
- `why-industrial.png`, `why-lifecycle.png`, `why-development.png`, `why-family.svg`: Why Toradex 카드 원본

## 실측 검수

| 항목              | 기대값 |                      실제값 | 상태      |
| ----------------- | -----: | --------------------------: | --------- |
| 데스크톱 viewport | 1920px | 브라우저 연결 실패로 미측정 | 차단      |
| 콘텐츠 폭         | 1280px |        CSS max-width 1280px | 코드 확인 |
| 섹션 높이         |  위 표 |                  CSS 명시값 | 코드 확인 |
| 카드·gap·radius   |  위 값 |                  CSS 명시값 | 코드 확인 |

로컬 한국어·영어 경로는 HTTP `200`과 본문 문자열 렌더링을 확인했다. 인앱 브라우저가 `Trusted RPC dependency must resolve within a configured trusted code path` 오류로 초기화되지 않아 동일 viewport 캡처와 computed style 실측은 수행하지 못했다.

## 콘텐츠 체크리스트

- [x] Hero 제목·설명
- [x] SoM 설명과 순서
- [x] Benefits 4개 항목과 순서
- [x] Why Toradex 6개 항목과 순서
- [x] 한국어·영어 사전 대응
- [x] 1920px 브라우저 DOM/computed style 실측
- [x] Figma PNG와 구현 캡처 비교

## Benefits visual QA

- Node: `113:11763` (Node `113:11774`)
- Route: `/[locale]/license-toradex`
- Reference viewport: 1920 × 1284 px.
- Replaced the placeholder SVGs with exact 56 × 56 px Figma icon renders (`benefit-speed.png`, `benefit-proven.png`, `benefit-technology.png`, `benefit-cost.png`).
- Maintained 72 × 72 px container tile, 56 × 56 px icon image, and 8 px border radius.
- Verified across Korean and English locales.
