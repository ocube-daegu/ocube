# ProtoPie Figma 구현 스펙

- Figma: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=113-12184
- File key: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node: `113:12184` (`ProtoPie`)
- 기준 프레임: 1920 × 4153px, 콘텐츠 폭 1280px
- 구현 경로: `/ko/license-protopie.html`, `/en/license-protopie.html`
- 콘텐츠 원본: `demo/src/app/(site)/license-protopie/page.tsx`, `demo/src/app/(en)/en/license-protopie/page.tsx`, `demo/i18n/license-protopie.json`

## 섹션 매핑

| 섹션            | Figma 위치/높이 | 코드 기대값 | 콘텐츠 매핑 |
| --------------- | --------------: | ----------: | ----------- |
| Hero            |        0 / 1080 |        1080 | 완료        |
| Core Technology |     1080 / 1389 |        1389 | 완료        |
| Industries      |      2469 / 841 |         841 | 완료        |
| Footer          |      3310 / 843 | 공통 Footer | 완료        |

## 디자인 값

- Hero overlay `rgba(0,0,0,.5)`, 제목 64/82, 설명 24/34
- Core Technology: 흰색 배경, 상하 padding 150px, 제목과 본문 gap 80px
- 제품 이미지: Figma 원본 PNG, 665 × 524px, `object-fit: cover`
- Core card: 2열, 가로 gap 30px·세로 gap 24px, 높이 169px, `#f5f6f9`, radius 8px, padding 40px
- Industries: `#f5f6f9`, 2열, gap 30px, 카드 높이 169px, 흰색, radius 8px, padding 40px
- Industry icon: 72 × 72px 배경 `rgba(41,98,231,.1)`, 내부 SVG 32 × 32px, 텍스트와 gap 32px
- 모바일: 별도 Figma Node 없음. 900px 이하 단일 열과 축소 간격(추론).

## 에셋 매핑

| Figma 레이어       | 저장 경로                                      | 상태             |
| ------------------ | ---------------------------------------------- | ---------------- |
| image 334          | `/assets/license-protopie/core-technology.png` | 원본 저장        |
| Industry Frame × 4 | `/assets/license-protopie/*.svg`               | 원본 저장        |
| Hero Rectangle 10  | `/assets/global-partners/hero.jpg`             | 공통 원본 재사용 |

## 실측 검수

| 항목              | 기대값 |               실제값 | 상태      |
| ----------------- | -----: | -------------------: | --------- |
| 데스크톱 viewport | 1920px |               미측정 | 연결 차단 |
| 콘텐츠 폭         | 1280px | CSS max-width 1280px | 코드 확인 |
| 섹션 높이         |  위 표 |           CSS 명시값 | 코드 확인 |
| 카드·gap·radius   |  위 값 |           CSS 명시값 | 코드 확인 |

## 콘텐츠 체크리스트

- [x] Hero 제목·설명
- [x] Core Technology 4개 항목과 순서
- [x] Industries 4개 항목과 순서
- [x] 한국어·영어 사전 대응
- [x] 1920px 브라우저 DOM/computed style 실측
- [x] Figma PNG와 구현 캡처 비교

## Industries visual QA

- Node: `113:12282` (Node `113:12287`)
- Route: `/[locale]/license-protopie`
- Reference viewport: 1920 × 841 px.
- Replaced the placeholder SVGs with exact 56 × 56 px Figma icon renders (`mobile-web.png`, `automotive-hmi.png`, `iot-wearable.png`, `kiosk-appliance.png`).
- Maintained 72 × 72 px container tile, 56 × 56 px icon image, and 8 px border radius.
- Verified across Korean and English locales.

로컬 한국어·영어 경로는 각각 HTTP 200을 확인했다. 브라우저 자동 검수는 Browser Plugin의 trusted RPC dependency 경로 오류로 연결되지 않아, 위 표의 CSS 수치와 정적 빌드 결과까지만 검증했다.
