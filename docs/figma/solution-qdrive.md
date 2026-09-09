# QDrive Figma 구현 스펙

- Figma: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=113-10398
- File key / Node ID: `TrGTCJ4x9RT8mMaxQaY2G5` / `113:10398`
- 기준 프레임: 1920 × 10209px, 콘텐츠 컨테이너 1280px
- 구현 경로: `/ko/solution-qdrive.html`, `/en/solution-qdrive.html`
- 콘텐츠 원본: `demo/src/app/(site)/solution-qdrive/page.tsx`, `demo/src/app/(en)/en/solution-qdrive/page.tsx`, `demo/src/data/solution-intro*.ts`, `features*.ts`, `sec-heads*.ts`, `cards*.ts`
- 비교 이미지: `docs/figma/solution-qdrive-reference.png`

## 섹션 스펙 및 매핑

| 섹션            | Figma 위치/높이 | 주요 수치                                             | 콘텐츠 매핑                       | 상태 |
| --------------- | --------------: | ----------------------------------------------------- | --------------------------------- | ---- |
| Hero            |      y 0 / 1080 | 헤더 86, 중앙 1280, 제목 64/82, 설명 24/34            | solution intro                    | 완료 |
| Intro           |   y 1080 / 1322 | 상하 150, 제목-미디어 80, 미디어 1280×735             | Figma QDrive dashboard            | 완료 |
| Overview        |    y 2402 / 917 | 상하 150, 2×2 카드, gap 24                            | demo overview 4항목               | 완료 |
| Features        |   y 3319 / 3305 | 앞 3행 이미지 좌측·뒤 3행 우측, 열 633/529, 행 gap 80 | demo 기능 6개와 Figma 원본 이미지 | 완료 |
| Standards       |   y 6624 / 1063 | 4열 150/440/345/345, 행 64                            | demo standards table 6행          | 완료 |
| Business Impact |    y 7687 / 736 | 배경 #2962e7, 카드 302×263, radius 16, gap 24         | demo impact 4항목                 | 완료 |
| Ideal Use Cases |    y 8423 / 943 | 배경 #e7f0fc, 2×2 카드, gap 30                        | demo fit 4항목                    | 완료 |
| Footer          |    y 9366 / 843 | 기존 SiteFooter 재사용                                | 공통 사전                         | 완료 |

## 디자인 값

- 배경: `#fafbfe`, `#fff`, `#f5f6f9`, `#2962e7`, `#e7f0fc`
- 주요 제목: Pretendard 48/60px; 기능 제목 30/36px; 본문 18/28px
- 기능 이미지 radius 12px, 앞 3행 열 gap 60px, 뒤 3행 양끝 정렬, 기능 행 gap 80px
- Features 상세 항목은 Figma처럼 18/24px 단일 행을 유지하고, 모바일에서만 자연 줄바꿈한다.
- Business Impact 본문은 254px 폭에서 카드별 Figma 줄바꿈을 유지한다.
- Hero는 같은 Figma 이미지 참조를 쓰는 공통 솔루션 원본 에셋을 재사용한다.
- QDrive 대시보드는 Figma 노드 렌더를 `public/assets/solution-qdrive/dashboard.png`에 저장했다.
- Features 이미지 6종은 Figma 원본 PNG를 `public/assets/solution-qdrive/features/`에 저장했다.
- 모바일 노드가 없어 900px 이하 단일 열, 좌우 20px, 섹션 상하 88px로 추론했다.

## 검수 기록

- [x] Figma 전체 PNG와 섹션 순서·배경·컨테이너·그리드 대조
- [x] `demo/` 한국어·영어 콘텐츠 및 표시 순서 대조
- [ ] 실제 DOM/computed style 측정 및 동일 viewport 캡처 비교: 인앱 브라우저 런타임의 신뢰 경로 오류로 자동 검수 차단

## Overview visual QA

- Node: `113:10429`
- Route: `/[locale]/solution-qdrive`
- Reference viewport: 1920 × 917 px.
- Replaced the shared 32 px data icons with four exact QDrive Figma renders at 56 × 56 px.
- Corrected the surfaces to the Figma hierarchy: `#f5f6f9` section with white cards.
- Preserved the 625 × 169 cards, 40 px padding, 8 px radius, 30 px column gap, and 24 px row gap.
- Korean and English layouts are regression-checked at 1024, 768, and 390 px.

## Ideal Use Cases visual QA

- Node: 113:10737
- Route: /[locale]/solution-qdrive
- Reference viewport: 1920 × 943 px.
- Replaced the shared icons in the four mobility cards with exact Figma renders.
- Preserved the #e7f0fc section background, 625 × 169 white cards, 30 px gap,
  40 px padding, 8 px radius, and 56 px icon tiles.
