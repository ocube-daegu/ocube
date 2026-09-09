# AgentQ Figma 구현 스펙

- Figma: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=113-9970
- File key / Node ID: `TrGTCJ4x9RT8mMaxQaY2G5` / `113:9970`
- 기준 프레임: 1920 × 10325px, 콘텐츠 컨테이너 1280px
- 구현 경로: `/ko/solution-agentq.html`, `/en/solution-agentq.html`
- 콘텐츠 원본: `demo/src/app/(site)/solution-agentq/page.tsx`, `demo/src/app/(en)/en/solution-agentq/page.tsx`, `demo/src/data/solution-intro*.ts`, `features*.ts`, `sec-heads*.ts`, `cards*.ts`
- 비교 이미지: `docs/figma/solution-agentq-reference.png` (Figma 전체 노드 export)

## 섹션 스펙 및 매핑

| 섹션             | Figma 위치/높이 | 주요 수치                                                    | 콘텐츠 매핑                              | 상태 |
| ---------------- | --------------: | ------------------------------------------------------------ | ---------------------------------------- | ---- |
| Hero             |      y 0 / 1080 | 헤더 86, 중앙 1280, 제목 64/82, 설명 24/34                   | solution intro                           | 완료 |
| Intro            |   y 1080 / 1322 | 상하 150, 제목-미디어 80, 미디어 1280×735                    | AgentQ hub 화면                          | 완료 |
| Overview         |    y 2402 / 917 | 상하 150, 2×2 카드, gap 24                                   | demo overview 4항목                      | 완료 |
| Architecture     |   y 3319 / 2982 | 좌 467, 우 715, 열 gap 98, 카드 gap 30, padding 48, radius 8 | Figma 모듈 6개(표제의 ‘8개’는 원본 유지) | 완료 |
| Runtime Pipeline |   y 6301 / 1240 | 407×215 단계 카드 3×2, gap 30; 하단 카드 625×145             | Figma 파이프라인 6단계 + demo 보조항목   | 완료 |
| Prototype        |    y 7541 / 820 | 배경 #e7f0fc, 카드 625×278, 2열, gap 30                      | demo proof 2개                           | 완료 |
| Ideal Use Cases  |   y 8361 / 1121 | 배경 #2962e7, 카드 415×306, 3×2, gap 18, radius 8            | demo scenarios 6개                       | 완료 |
| Footer           |    y 9482 / 843 | 기존 SiteFooter 재사용                                       | 공통 사전                                | 완료 |

## 디자인 값

- 기본 배경: `#fafbfe`; 교차 배경: `#fff`, `#f5f6f9`, `#e7f0fc`, `#2962e7`
- 본문 타이포그래피: Pretendard, 제목 48/60px, 설명 20/32px; 카드 제목 20–30px
- 공통 radius: 8px; 모듈 카드 padding 48px; 섹션 상하 padding 150px
- Hero와 태블릿 대시보드는 Figma 원본 렌더 에셋을 `public/assets/solution-agentq/`에 저장하고, Overview 4종·Ideal Use Cases 6종 아이콘도 Figma SVG를 사용했다.
- Ideal Use Cases description은 334.67px 본문 폭을 기준으로 Figma의 자연 줄바꿈과 명시 개행을 카드별로 적용했다.
- Runtime Pipeline 카드는 행 우선으로 1→2→3 / 4→5→6 배치하고, reveal 시 90ms 간격으로 왼쪽에서 오른쪽 순서로 노출한다.
- 모바일 Figma 노드가 없어 900px 이하에서 단일 열, 20px 좌우 여백, 88px 섹션 여백으로 추론했다.

## 검수 기록

- [x] Figma 전체 PNG와 섹션 순서·배경·컨테이너·카드 열 수 대조
- [x] `demo/` 한국어·영어 콘텐츠 및 표시 순서 대조
- [ ] 실제 DOM/computed style 측정: 인앱 브라우저 런타임의 신뢰 경로 오류로 자동 측정 차단
- [ ] 동일 viewport(1920px) 최종 캡처 비교: 같은 브라우저 연결 오류로 구현 화면 캡처 차단

## Overview icon visual QA

- Node: `113:10081`
- Route: `/[locale]/solution-agentq`
- Reference viewport: 1920 × 917 px.
- Four exact 224 × 224 transparent PNG renders are used.
- All cards share the Figma hierarchy: 72 × 72 tile with a 56 × 56 image, 625 × 169 muted card,
  30 px column gap, 24 px row gap, 40 px card padding, and 8 px radius.
- The Figma node accidentally contains QFactory heading copy. This is treated as an intentional content-source
  difference: the implementation keeps the AgentQ dictionary heading and card copy.
- Korean and English layouts are regression-checked at 1024, 768, and 390 px.

## Ideal Use Cases visual QA

- Node: `113:10205`
- Route: `/[locale]/solution-agentq`
- Reference viewport: 1920 × 1121 px.
- The six existing SVG assets preserve the exact Figma image/vector nodes at 32 × 32 px.
- The section keeps the 1280 × 630 grid, 414.67 × 306 cards, 18 px gaps, 40 px padding,
  8 px radius, and `#2962e7` background.
- Korean and English layouts are regression-checked at 1024, 768, and 390 px.
