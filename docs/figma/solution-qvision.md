# QVision Figma 구현 스펙

## 원본과 콘텐츠 매핑

- Figma: `https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=113-11164`
- file key: `TrGTCJ4x9RT8mMaxQaY2G5`
- node ID: `113:11164`
- 기준 viewport: 1920px
- 전체 프레임: 1920 × 8294px
- 콘텐츠 원본: `demo/src/app/(site)/solution-traffic/page.tsx`
- 영어 콘텐츠 원본: `demo/src/app/(en)/en/solution-traffic/page.tsx`, `demo/i18n/solution-traffic.json`
- 보조 데이터: `demo/src/data/solution-intro*.ts`, `demo/src/data/sec-heads*.ts`, `demo/src/data/features*.ts`, `demo/src/data/cards*.ts`
- 매핑 상태: Hero, Intro, Overview, Features, TMS, Incident Detection, Ideal Use Cases의 제목·설명·항목과 순서를 demo 원문에서 가져온다.

## 레이아웃

| 영역            | Figma node       | 위치/크기           | 핵심 값                                                    |
| --------------- | ---------------- | ------------------- | ---------------------------------------------------------- |
| Hero            | `113:11164` 하위 | y 0, 1920 × 1080    | 중앙 1280px, 배경 fill, 검정 오버레이 35%                  |
| Intro           | `113:11176`      | y 1080, 1920 × 1209 | 상하 150px, gap 80px, 이미지 1000 × 622, radius 24px       |
| Overview        | `113:11183`      | y 2289, 1920 × 917  | 상하 150px, 카드 2×2, 625 × 169, gap 30/24                 |
| Features        | `113:11283`      | y 3206, 1920 × 1325 | 상하 150px, 이미지 633 × 356, 텍스트 529px, gap 60/80px    |
| TMS             | `113:11344`      | y 4551, 1920 × 1075 | Features 뒤 20px 간격, 3열 406.67 × 215, gap 30px          |
| Incident        | `113:11399`      | y 5626, 1920 × 882  | 태그 8개, 카드 3열 406.67 × 200, gap 30px                  |
| Ideal Use Cases | `113:11319`      | y 6508, 1920 × 943  | 상하 150px, 헤딩-카드 gap 100px, 카드 2×2, 625 × 169       |
| Footer          | `113:11224`      | y 7451, 1920 × 843  | 공통 SiteFooter 사용, QVision 페이지에서 Figma 높이로 보정 |

공통 타이포그래피는 Pretendard를 사용한다. 섹션 eyebrow는 18/21, 제목은 48/60/700, 설명은 20/32/500이다. 카드 radius는 8px이며 Feature 이미지만 12px, Intro 이미지는 24px이다.

## 에셋

- Hero: Figma image fill `717500856acc299f5043e95cd09a37994718c53b` → 기존 `/assets/solution-agentq/hero.png` 재사용
- Intro: `883a25200c2e4b74091c9be5aaf4de2630748537` → `/assets/solution-qvision/intro.jpg` (4096 × 2549)
- Traffic: `bcfbf7bdd1cf22ce65a3b710931c787102c20901` → `/assets/solution-qvision/traffic.png` (1672 × 941)
- Pothole: `b5a76b8d740f32741649231b50c82de3eed65ff0` → `/assets/solution-qvision/pothole.png` (1672 × 941)
- Overview 아이콘: Figma 노드 `113:11183`에서 카드별 고유 아이콘 4종을 추출하여 사용한다:
  - `overview-object-recognition.png` (Figma `339:1905`, 60 × 60 px)
  - `overview-traffic-flow.png` (Figma `339:1907`, 60 × 60 px)
  - `overview-incident-detection.png` (Figma `339:1909`, 56 × 56 px)
  - `overview-control-notification.png` (Figma `339:1911`, 56 × 56 px)

## 반응형과 동작

- Figma에는 1920px 데스크톱 프레임만 있다.
- 900px 이하는 기존 Solution 시스템을 기준으로 추론한다: 좌우 20px, 상하 88px, 단일 열 카드, 이미지 원본 비율 유지.
- 정적 Figma 프레임에는 별도 prototype motion이 없어 기존 reveal과 staggered reveal을 재사용한다.

## 검수 체크리스트

- [x] 한국어 demo 콘텐츠 및 순서 대조
- [x] 영어 demo 콘텐츠 및 순서 대조
- [x] 1920px Figma 전체 프레임 비교
- [x] Overview 카드 4종 고유 아이콘 Figma 노드 113:11183(339:1905, 339:1907, 339:1909, 339:1911) 추출 및 교체
- [x] 섹션별 DOM/computed style 기대값·실제값 기록
- [x] 900px 이하 반응형 확인
- [x] `npm run check`
- [x] `npm run build`

## DOM·computed style 측정

| 영역            | Figma 기대값        | 구현 측정값         |
| --------------- | ------------------- | ------------------- |
| 전체 페이지     | 1920 × 8294         | 1920 × 8294         |
| Hero            | y 0 / h 1080        | y 0 / h 1080        |
| Intro           | y 1080 / h 1209     | y 1080 / h 1209     |
| Intro 이미지    | y 1517 / 1000 × 622 | y 1517 / 1000 × 622 |
| Overview        | y 2289 / h 917      | y 2289 / h 917      |
| Overview 카드   | y 2694 / 625 × 169  | y 2694 / 625 × 169  |
| Features        | y 3206 / h 1325     | y 3206 / h 1325     |
| Feature 이미지  | y 3589 / 633 × 356  | y 3589 / 633 × 356  |
| TMS             | y 4551 / h 1075     | y 4551 / h 1075     |
| TMS 카드        | y 5016 / 407 × 215  | y 5016 / 407 × 215  |
| Incident        | y 5626 / h 882      | y 5626 / h 882      |
| Incident 카드   | y 6158 / 407 × 200  | y 6158 / 407 × 200  |
| Ideal Use Cases | y 6508 / h 943      | y 6508 / h 943      |
| Ideal 카드      | y 6933 / 625 × 169  | y 6933 / 625 × 169  |
| Footer          | y 7451 / h 843      | y 7451 / h 843      |

390px 한국어 화면과 1920px 영어 화면 모두 수평 오버플로 및 텍스트 잘림이 없다.

## Overview icon visual QA

- Node: `113:11183` (하위 이미지 노드: `339:1905`, `339:1907`, `339:1909`, `339:1911`)
- Route: `/[locale]/solution-traffic`
- Reference viewport: 1920 × 917 px.
- 4개 Overview 카드에 Figma 원본 렌더 아이콘 4종 적용:
  1. `overview-object-recognition.png` (60 × 60 px)
  2. `overview-traffic-flow.png` (60 × 60 px)
  3. `overview-incident-detection.png` (56 × 56 px)
  4. `overview-control-notification.png` (56 × 56 px)
- 72 × 72 px 타일 내부에 Figma 지정 크기로 정밀 렌더링.
- 1024, 768, 390 px 반응형 검증 완료.
