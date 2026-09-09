# EVCP Figma 구현 스펙

## 원본과 콘텐츠 매핑

- Figma: `https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=113-10797`
- file key: `TrGTCJ4x9RT8mMaxQaY2G5`
- node ID: `113:10797`
- 기준 viewport: 1920px
- 전체 프레임: 1920 × 9584px
- 콘텐츠 원본: `demo/src/app/(site)/solution-evcp/page.tsx`
- 영어 콘텐츠 원본: `demo/src/app/(en)/en/solution-evcp/page.tsx`, `demo/i18n/solution-evcp.json`
- 보조 데이터: `demo/src/data/solution-intro.ts`, `demo/src/data/sec-heads.ts`, `demo/src/data/features.ts`, `demo/src/data/cards.ts`, `demo/src/data/applications.ts`
- 매핑 상태: Hero, Intro, Overview, AI Operations Console, Service Architecture, Reference, Ideal Use Cases 모두 demo 원문의 항목과 순서를 사용한다.

## 레이아웃

| 영역            | Figma node       | 위치/크기           | 핵심 값                                                        |
| --------------- | ---------------- | ------------------- | -------------------------------------------------------------- |
| Hero            | `113:10797` 하위 | y 0, 1920 × 1080    | 중앙 1280px, 배경 fill, 검정 오버레이 35%                      |
| Intro           | `113:10809`      | y 1080, 1920 × 1322 | 상하 150px, 요소 gap 80px, 대시보드 1280 × 735                 |
| Overview        | `113:10822`      | y 2402, 1920 × 977  | 상하 150px, 헤딩 855px, 카드 2×2, 625 × 169, gap 30/24         |
| Operations      | `113:10863`      | y 3379, 1280 × 2502 | 상하 150px, 좌 427px sticky, gap 98px, 우 카드 715px, gap 30px |
| Architecture    | `113:10966`      | y 5881, 1920 × 806  | 상하 150px, 파랑 `#2962e7`, 4열 302 × 191, gap 24px            |
| Reference       | `113:11097`      | y 6687, 1920 × 1111 | 상하 150px, 통계 4열 302 × 191, 사례 2열 625 × 310             |
| Ideal Use Cases | `113:10997`      | y 7798, 1920 × 943  | 상하 150px, 헤딩-카드 gap 100px, 카드 2×2                      |

공통 타이포그래피는 Pretendard를 사용한다. 섹션 eyebrow는 18/21, 제목은 48/60/700, 설명은 20/32/500이다. 카드 제목은 24/29/700, 본문은 18/24 또는 18/28이다. 카드 radius는 8px, 아키텍처·통계 카드 radius는 12px이다.

## 에셋

- Hero: Figma image fill `717500856acc299f5043e95cd09a37994718c53b` → `/assets/solution-evcp/hero.png` (4096 × 2560)
- Dashboard: Figma image fill `5ea0c7c065afc458aa525d87281c19531e2cb169` → `/assets/solution-evcp/dashboard.png` (1672 × 941)
- Overview icons: Figma mask groups `339:1862`, `339:1866`, `339:1870`, `339:1874` → `/assets/solution-evcp/overview-*.png`

## 반응형과 동작

- Figma에는 1920px 데스크톱 프레임만 있다.
- 900px 이하 레이아웃은 기존 Solution 페이지 시스템을 기준으로 추론한다: 섹션 좌우 20px, 상하 88px, 단일 열 카드, 대시보드 원본 비율 유지.
- Operations의 sticky 좌측 헤딩은 모바일에서 일반 흐름으로 전환한다.
- 정적 Figma 프레임에는 별도 prototype motion이 없으므로 기존 `SolutionReveal`, `SolutionStaggeredReveal`, `SolutionScrollProgress` 동작을 재사용한다.

## 검수 체크리스트

- [x] 한국어 demo 콘텐츠 및 순서 대조
- [x] 영어 demo 콘텐츠 및 순서 대조
- [x] 1920px Figma 전체 프레임 비교
- [x] 섹션별 DOM/computed style 기대값·실제값 기록
- [x] 900px 이하 반응형 확인
- [x] `npm run check`
- [x] `npm run build`

## DOM·computed style 측정

로컬 렌더링을 Chromium 1920px viewport에서 측정했다.

| 항목                  | Figma 기대값           | 실제값                 |
| --------------------- | ---------------------- | ---------------------- |
| 전체 페이지           | 1920 × 9584            | 1920 × 9584            |
| Hero                  | y 0, h 1080            | y 0, h 1080            |
| Intro                 | y 1080, h 1322         | y 1080, h 1322         |
| Overview              | y 2402, h 977          | y 2402, h 977          |
| Overview 첫 카드      | 625 × 169, p 40, r 8   | 625 × 169, p 40, r 8   |
| Operations            | y 3379, h 2502         | y 3379, h 2502         |
| Operations 내부       | w 1280, gap 98, py 150 | w 1280, gap 98, py 150 |
| Operations 첫 카드    | 715 × 422, p 48, r 8   | 715 × 422, p 48, r 8   |
| Architecture          | y 5881, h 806          | y 5881, h 806          |
| Reference             | y 6687, h 1111         | y 6687, h 1111         |
| Reference 통계 그리드 | w 1280, h 191, gap 24  | w 1280, h 191, gap 24  |
| Ideal Use Cases       | y 7798, h 943          | y 7798, h 943          |
| Footer                | y 8741, h 843          | y 8741, h 843          |

390px 한국어 화면은 `scrollWidth`와 viewport가 모두 390px이고 카드 텍스트 잘림이 없다. 1920px 영어 화면도 `scrollWidth` 1920px, 전체 높이 9584px이며 고정 높이 카드의 텍스트 잘림이 없다.

## Overview(113:10822) 시각 QA 재검증

- Figma 노드 `113:10822`를 1440px viewport에서 확인했다.
- 구현의 Overview 섹션 배경 `#f5f6f9`, 흰색 카드 4개, 2×2 배치, 카드 `625 × 169px`, padding `40px`, radius `8px`이 시안과 일치한다.
- Overview 카드 아이콘은 Figma 마스크 그룹 `339:1862`, `339:1866`, `339:1870`, `339:1874`를 PNG로 추출해 적용했다.
- Ideal Use Cases 카드 아이콘은 Figma 마스크 그룹 `339:2351`, `339:2355`, `339:2359`, `339:2363`을 PNG로 추출해 별도 적용했다.
- 아이콘 매핑·카드 surface·크기 회귀 검사를 `tests/visual/solution-platform-layout.spec.ts`에 추가했다.
- Ideal Use Cases 노드 `113:10997`도 확인했다. 섹션 배경 `#e7f0fc`, 헤딩-카드 간격 `100px`, 2×2 카드 `625 × 169px`, padding `40px`, radius `8px`이 일치하며 전용 Ideal Use Cases 아이콘 4종으로 교체했다.
