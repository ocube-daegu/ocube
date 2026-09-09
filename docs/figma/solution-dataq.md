# QData Figma 구현 스펙

## 원본

- Figma URL: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=113-9058
- File key: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node ID: `113:9058`
- 기준 viewport: 1920px
- 전체 프레임: 1920 × 10939px (푸터 포함 1203px까지 이어지는 원본 좌표 기준)
- 구현 경로: `/ko/solution-dataq.html`, `/en/solution-dataq.html`

## 레이아웃 스펙

| 섹션            | Figma y/높이 | 컨테이너 | 핵심 스펙                                                                |
| --------------- | -----------: | -------: | ------------------------------------------------------------------------ |
| Hero            |     0 / 1080 |     1280 | 제목 64/82/700, eyebrow 24/29/600, 본문 24/34, 검정 오버레이 35%         |
| Product intro   |  1080 / 1617 |     1280 | 상하 150, heading→dashboard 80, dashboard 1280×735, 카드 302×215, gap 24 |
| Overview        |   2697 / 977 |     1280 | 상하 150, 2×2 카드 625×169, gap 30×24, 카드 padding 40                   |
| Data flow       |  3674 / 1889 |     1280 | 상하 150, heading→grid 80, grid 1274, gap 30, 카드 radius 12             |
| Features        |  5563 / 2623 |     1280 | 상하 150, heading 93, row 633+60+529, row 366, row gap 80                |
| Standards       |   8186 / 973 |     1280 | 상하 150, 3×2 카드 415×200, gap 18, padding 40                           |
| Ideal use cases |   9159 / 937 |     1280 | 상하 150, heading→grid 100, 2×2 카드 625×169, gap 30×24                  |

## 공통 시각 값

- 섹션 title: Pretendard 48px / 60px / 700 / -0.96px
- 섹션 eyebrow: 18px / 21px / 500 / `#2962e7`
- 섹션 설명: 20px / 32px / 500 / -0.4px
- 카드 title: 24px / 29px / 700
- 카드 body: 16–18px / 22–26px / 400
- 기본 본문색: `#222222`, 보조색: `#615d59`
- 밝은 배경: `#f5f6f9`, 카드 배경: `#fafbfe`, 강조색: `#2962e7`
- radius: 기본 카드 8px, 파이프라인 12px, dashboard 40px/내부 30px
- feature copy: title 30/36, description 18/28, title→description 18px, description→details 36px, detail row 18/24와 row gap 12px
- standards card: 415×200, padding 40px, title row 32px, description 18/24 및 카드 하단 정렬 (두 줄 기준 title→description 40px)
- ideal use case icon tile: 72×72, padding 20px, radius 8px, `#2962e7` 10% background; icon과 copy 상단 정렬
- overview description: 각 카드 18px / 24px의 2행 고정, Figma 텍스트 노드의 의미 단위 줄바꿈 적용
- intro 카드 본문 강조: 의미 구간 Pretendard 16px / 26px / 600 / `#2962e7` (Figma mixed text style)
- core pipeline 내부 grid: 351px (`101px × 3행 + 24px × 2 gap`), 카드 padding 20px, 세로 `space-between`, 제목→설명 실측 간격 18px, 1–6 ordered marker
- core pipeline card: 844×622, padding 40px 30px 30px, 74px header group / 351px grid / 24px footnote를 세로 `space-between` 배치 (실측 간격 51.5px)

## 에셋 매핑

- `hero.webp`: Figma imageRef `717500...`, 4096×2560 원본을 2560px WebP로 최적화
- `dashboard.png`: `69875c...`, 1448×1086
- `feature-processing.png`: `0bdb2c...`, 1448×1086
- `feature-quality.png`: `63c677...`, 1448×1086
- `feature-recovery.png`: `93adca...`, 1448×1086
- `feature-access.png`: `cf00a7...`, 1448×1086
- overview icon SVG 4개: nodes `113:9113`, `113:9121`, `113:9130`, `113:9138`
- standards icon: raw PNG 3개와 nodes `113:9270`, `113:9285` SVG

## 반응형·동작 추론

- Figma는 1920px 데스크톱 프레임만 제공했다.
- 태블릿은 2열을 유지 가능한 구간까지 보간하고, 900px 이하에서 카드·기능 행을 1열로 전환한다.
- 모바일 hero는 760px로 보간하며 이미지 중심을 53%로 조정한다.
- 정적 시안에 명시된 모션은 없어 기존 솔루션 페이지 패턴에 맞춰 `IntersectionObserver` 기반 720ms 아래→위 reveal을 적용한다.
- Features는 텍스트를 상시 표시하고 각 이미지만 독립적으로 뷰포트 진입 시 720ms 아래→위 reveal을 적용한다.
- `prefers-reduced-motion`에서는 reveal 전환을 제거한다.

## 최종 검수

| 항목               | Figma 기대값                                | 브라우저 실측값                             | 결과     |
| ------------------ | ------------------------------------------- | ------------------------------------------- | -------- |
| 섹션 높이          | 1080 / 1617 / 977 / 1889 / 2623 / 973 / 937 | 1080 / 1617 / 977 / 1889 / 2623 / 973 / 937 | 일치     |
| 컨테이너           | 1280px, x=320                               | 1280px, x=320                               | 일치     |
| intro 카드         | 302×215, gap 24                             | 302×215, gap 24                             | 일치     |
| overview/fit 카드  | 625×169, gap 30×24                          | 625×169, gap 30×24                          | 일치     |
| pipeline 상단 카드 | 406 + 844, gap 30                           | 407 + 843, gap 30                           | 1px 이내 |
| feature 행         | 1280×366, media 633, gap 60, copy 529       | 1280×366, media 633, gap 60, copy 529       | 일치     |
| standards 카드     | 415×200, gap 18, padding 40, radius 8       | 415×200, gap 18, padding 40, radius 8       | 일치     |
| 섹션 title         | 48/60/700/-0.96, `#000`                     | 48/60/700/-0.96, `rgb(0,0,0)`               | 일치     |
| 카드 title         | 24/29/700, `#222`                           | 24/29/700, `rgb(34,34,34)`                  | 일치     |

- [x] Figma PNG와 전체 섹션 순서·배경·이미지 방향 비교
- [x] Hero 높이·텍스트 크기·정렬 비교
- [x] 각 섹션 높이와 1280px 컨테이너 실측
- [x] dashboard, feature 이미지 crop 비교
- [x] 카드 grid, padding, gap, radius 실측 (허용 오차 2px)
- [x] 글꼴 크기·굵기·행간과 색상 실측
- [x] 한국어·영어 페이지 및 canonical/alternate/OG 메타데이터 확인
- [x] 390px 보간 레이아웃 가로 overflow 0px 및 1열 배치 확인
- [x] 11개 reveal 순차 노출 및 맨 위로 버튼 확인
- [x] 모든 이미지 `naturalWidth > 0`, 빈 Next.js 오류 오버레이 확인
- [x] `npm run check`, `npm run build` 최종 재검증

### 검수 환경 메모

- 인앱 브라우저의 실제 viewport는 1280×720으로 고정되어 있어, 1920px main layout은 검수 중에 페이지 너비를 1920px로 한정한 뒤 실제 DOM/computed style을 측정하고 원복했다.
- 동일 노드의 Figma 전체 PNG와 1280px 런타임 캡처를 함께 비교했으며, 최종 소스에는 검수용 강제 너비가 남아 있지 않다.
- 모바일은 Figma 노드가 없어 `추론` 값이며, 검수 중 390px main layout과 모바일 media rule을 강제 적용해 실제 카드 흐름과 overflow를 확인하고 원복했다.
