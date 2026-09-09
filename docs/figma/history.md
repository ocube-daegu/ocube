# History — Figma implementation spec

- Figma URL: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=113-12516
- File key: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node ID: `113:12516`
- 기준 viewport / frame: `1920 × 5129`
- 구현 route: `/ko/company.html`, `/en/company.html`
- 콘텐츠 원본: `demo/src/components/pages/company-page.tsx`, `demo/src/data/history.ts`, `demo/i18n/company.json`

## 섹션 매핑

| Figma section | 위치 / 크기                                    | 콘텐츠 매핑                                                            |
| ------------- | ---------------------------------------------- | ---------------------------------------------------------------------- |
| Hero          | `y 0`, `1920 × 1080`                           | demo company hero의 badge·title·lead 사용                              |
| History       | `y 1080`, `h 3206`, `py 150`, container `1280` | Figma·demo의 4기·3기·2기·1기와 `2024~`부터 `2012~2007`까지의 이력 사용 |
| Footer        | `y 4286`, `h 843`                              | 기존 `SiteFooter` 공통 컴포넌트 사용                                   |

연혁은 Figma의 4개 성장 단계 순서대로 `2024~`, `2023~2019`, `2018~2013`, `2012~2007`을 노출한다. 단계별 제목·설명·세부 이력은 demo 데이터를 한국어와 영어 사전에 각각 매핑한다.

## 디자인 값

- Hero: `1080px`, About과 동일한 `hero.jpg`, cover, 검정 overlay `40%`, eyebrow `24/600`, title `64/82/700`, description `24/34`.
- History section: 흰색, `py 150`, 공통 heading eyebrow `18/21/500`, title `48/60/700`, heading-image 간격 `80`.
- History image: `1280 × 480`, Figma raw JPEG `4096 × 2048`, cover.
- Timeline: 이미지 아래 `80`, max width `1280`, 그룹 간격 `150`; 좌측 개요 `560`, 우측 이력 `615.668`; year `48/60/700`, range `32/60/600`; 단계 카드 `#f5f6f9`, padding `32`, title `24/700`, description `18/24`; marker `30 × 30`, marker-item 간격 `72`; item `20/32`, 행 간격 `30`.
- 색상: primary `#2962e7`, text `#000`, timeline base line `#d7deea` / `1px`, scroll progress line `#2962e7` / `2px`, background `#fff`.

## 공통 컴포넌트

- About와 History가 `CompanyPageFrame`을 공유해 `SiteHeader`, `main`, `SiteFooter`, `BackToTop` 로직과 UI를 한 원본으로 사용한다.
- `CompanySectionHeading`을 공유해 eyebrow·section title 스타일과 모바일 타이포를 공통화한다.
- Hero는 기존 `SubpageHero`의 진입 인터랙션을 그대로 재사용한다.
- 모든 타임라인 마커(마지막 `2012~2007` 포함) 아래 선은 사용자 요청에 따라 스크롤 기준선(`62vh`) 통과 비율을 계산해 회색에서 파란색으로 위→아래 연속 채움 처리한다. `prefers-reduced-motion`에서는 완성 상태로 고정한다 (`추론`: Figma 정적 Node에는 motion 값 없음).
- demo와 동일하게 각 연혁 구간의 왼쪽 연도·단계 카드는 데스크톱에서 헤더 아래 `104px`에 sticky로 유지되고, 해당 구간의 오른쪽 이력이 끝나면 다음 카드로 교체된다. `900px` 이하에서는 sticky를 해제해 일반 세로 흐름으로 표시한다.

## 에셋 매핑

- Hero: 기존 `/assets/company/hero.jpg` 재사용 — Figma image ref `98e5f034b8bad43e2831a32c8182e99aadd560f1`.
- `/assets/history/timeline.jpg`: Figma raw JPEG `4096 × 2048`, image ref `8b26685df2d31bc0c86e9bec63552be58a813806`.
- `/assets/history/timeline-marker.svg`: Figma vector export, `30 × 30`.

## 반응형

- Figma는 desktop Node만 제공됨.
- `900px` 이하에서 단계 개요와 이력 목록을 세로로 쌓고 History section `py 100` 적용 (`추론`).
- `640px` 이하에서 카드 padding과 연도·단계 타이포를 축소하고 이미지 `4:3`, section `py 80`, item `16/24`로 보간 (`추론`).

## 검수 체크리스트

- [x] Figma 1920px screenshot과 Hero·History 위치 비교
- [x] 한국어 콘텐츠를 demo 원본과 대조
- [x] 영어 콘텐츠를 demo 원본과 대조
- [x] desktop DOM/computed style 측정값 기록
- [x] tablet/mobile overflow 확인
- [x] `npm run check`
- [x] `npm run build`

## 검수 결과

- 2026-08-21: `/ko/company`를 `1920 × 1080` viewport에서 비교. Hero `y 0 / h 1080`, History `y 1080 / h 3206`, 이미지 `y 1403 / 1280 × 480`, timeline `y 1963`, Footer `y 4286`으로 Figma 좌표와 일치.
- 한국어 4개 그룹의 시작 위치는 `1963 / 2376 / 2930 / 3484`; 카드와 세부 이력의 타이포·간격·축 구조를 Figma와 대조.
- `/en/company`에서 영어 문구와 4개 그룹을 확인. 번역 길이에 따른 카드·섹션 높이 증가는 의도된 locale 차이이며 가로 overflow 없음.
- 모바일 `390 × 844` viewport에서 단계 개요와 이력 목록이 세로로 배치되고 가로 overflow가 없음을 확인.
- 한국어 전체 문서 높이는 `5126px`로 Figma frame과 `3px` 차이. History와 Footer 시작 좌표는 정확히 일치하므로 차이는 공유 Footer 렌더링/브라우저 환경에서 발생한다.
- 공통 Footer 문의 CTA는 Figma `113:12645` 기준 원형 `120 × 120`, 배경 `#2962e7`, 내부 `ep:right` 원본 SVG `48 × 48`로 보정했다. 기존 직접 작성한 `19 × 17` 화살표는 원본 에셋으로 교체했다.
- 공통 Footer `113:12593`을 상세 재검수해 CTA 제목 `72px / 86.4px / 700`, tracking `-1.44px`, 설명 `20px / 36px / 500`, tracking `-0.2px`와 한국어 지정 2줄을 적용했다. 정보 영역은 CTA 아래 `100px`, identity와 주소 사이 `30px`, 하단 legal 영역은 `80px` 간격으로 맞췄다.
- Footer identity는 로고 `120 × 40`과 opacity `30%`, 회사명 `20px`; 주소와 navigation은 `16px`, navigation은 Figma의 Business / Solution 2열 / Company 4열 구조로 변경했다. copyright·대표자·사업자번호와 전화·이메일·개인정보 링크는 `12px`로 구성했다.
- 1280px 한국어 실측에서 제목 `72px`, 설명 높이 `72px`(2줄), navigation `438px / 4열`, 가로 overflow 없음. 영어는 제목과 설명이 각각 2줄로 늘어나 Footer 높이가 증가하지만 겹침과 가로 overflow는 없다 (`의도된 차이`: locale 문장 길이).
- 공통 Header의 초기 데스크톱 상태는 Figma `113:12652` 기준 높이 `86px`, 흰색 `15%` 반투명 배경과 `5px` backdrop blur를 적용했다. 1Depth 대메뉴는 Figma처럼 텍스트만 표시하고 기존 `▾` 문자는 제거했다.
