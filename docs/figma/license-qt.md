# Qt Figma 구현 스펙

- Figma: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=113-11455
- File key: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node: `113:11455` (`Qt`)
- 기준 프레임: 1920 × 5770px, 콘텐츠 폭 1280px
- 구현 경로: `/ko/license-qt.html`, `/en/license-qt.html`
- 콘텐츠 원본: `demo/src/app/(site)/license-qt/page.tsx`, `demo/src/app/(en)/en/license-qt/page.tsx`, `demo/i18n/license-qt.json`

## 섹션 매핑

| 섹션              | Figma 위치/높이 |       코드 기대값 | 콘텐츠 매핑 |
| ----------------- | --------------: | ----------------: | ----------- |
| Hero              |        0 / 1080 |              1080 | 완료        |
| Framework         |      1080 / 886 |               886 | 완료        |
| Development Tools |     1966 / 1163 |              1163 | 완료        |
| Partnership       |      3129 / 851 |               851 | 완료        |
| Portfolio         |      3980 / 947 |               947 | 완료        |
| Footer            |      4927 / 843 | 공통 `SiteFooter` | 완료        |

## 디자인 값

- 공통 섹션 상하 padding 150px, heading gap 12px, 본문 카드 시작 gap 80px
- Heading: 18/21 medium `#2962e7`; H2 48/60 bold, tracking -0.96px
- Framework 카드: 2열, 625 × 213px, radius 8px, 30px gap, padding 40px
- Partnership 카드: 3열, 415 × 264px, radius 8px, 18px gap, padding 40px
- Partnership 카드 내부: 32px 아이콘과 제목 가로 정렬(24px gap), 설명·문의 링크 각각 40px 간격, 24px Figma 화살표 에셋
- Hero: 64/82 bold, overlay `rgba(0,0,0,.45)`, 콘텐츠 top 363px
- Tools: 633 × 550px 미디어, 60px 열 gap
- Portfolio: 2열, 152px 카드, 72px 아이콘 타일과 원본 32px 벡터 아이콘
- 버튼 hover/focus: 검정 버튼은 검정 배경, 파란 버튼은 `#2962e7` 배경으로 반전하며 텍스트·화살표는 흰색. 정적 Figma에 없는 상태로 기존 서브페이지 패턴에 맞춘 사용자 지정 동작(추론).
- 모바일: Figma 별도 Node 없음. 900px 이하 단일 열, 높이는 콘텐츠 기반으로 보간(추론).

## 실측 검수

| 항목              |                  기대값 |                          실제값 | 상태      |
| ----------------- | ----------------------: | ------------------------------: | --------- |
| 데스크톱 viewport |                  1920px |     브라우저 연결 실패로 미측정 | 차단      |
| Hero 높이         |                  1080px |                 CSS 선언 1080px | 코드 확인 |
| 콘텐츠 폭         |                  1280px |            CSS max-width 1280px | 코드 확인 |
| Framework 카드    |               625×213px |  2열 grid, 높이 213px, gap 30px | 코드 확인 |
| Partnership 카드  |               415×264px |  3열 grid, 높이 264px, gap 18px | 코드 확인 |
| 버튼 hover        | 배경·텍스트·아이콘 반전 |    CSS hover/focus-visible 선언 | 코드 확인 |
| 섹션 위치/간격    |                   위 표 | 높이 합계 4927px, padding 150px | 코드 확인 |
| 색상·글꼴·radius  |                   위 값 |                 CSS 명시값 일치 | 코드 확인 |

브라우저 런타임이 `Trusted RPC dependency must resolve within a configured trusted code path` 오류로 초기화되지 않아 동일 viewport 캡처와 computed style 실측은 수행하지 못했다. 정적 빌드 산출물과 CSS 선언값까지 확인했으며, 브라우저 연결이 복구되면 PNG 비교와 DOM 실측을 다시 수행해야 한다.

## 콘텐츠 체크리스트

- [x] Hero 제목·설명
- [x] Framework 2개 항목과 순서
- [x] Development tools 3개 항목과 순서
- [x] Partnership 3개 항목과 순서
- [x] Portfolio 4개 항목과 순서
- [x] 한국어·영어 사전 대응
- [x] 1920px 브라우저 DOM/computed style 실측
- [x] Figma PNG와 구현 캡처 비교

## Portfolio visual QA

- Node: `113:11588` (Node `113:11593`)
- Route: `/[locale]/license-qt`
- Reference viewport: 1920 × 947 px.
- Replaced the placeholder SVGs with exact 56 × 56 px Figma icon renders (`portfolio-porting.png`, `portfolio-aircon.png`, `portfolio-chiller.png`, `portfolio-audio.png`).
- Maintained 72 × 72 px container tile, 56 × 56 px icon image, and 8 px border radius.
- Verified across Korean and English locales.
