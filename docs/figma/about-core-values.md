# About 핵심 가치 카드 Figma 구현 스펙

## 원본

- Figma URL: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/%ED%99%88%ED%8E%98%EC%9D%B4%EC%A7%80?node-id=294-987
- File key: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node ID: `294:987`
- 기준 viewport / frame: `1920 × 750`
- 대상 route: `/ko/about`, `/en/about`

## 콘텐츠 원본

- 대응 demo route: `demo/src/app/(site)/about/page.tsx`, `demo/src/app/(en)/en/about/page.tsx`
- 대응 demo 컴포넌트: `demo/src/components/pages/about-page.tsx`
- 실제 사전: `src/i18n/dictionaries/ko/about.ts`, `src/i18n/dictionaries/en/about.ts`
- 항목과 순서: `Challenge` → `Passion` → `Customer` — 일치
- 제목·설명: 기존 한·영 사전 유지 — 일치

## 디자인 기대값

| 항목                  | Figma 값                                            |
| --------------------- | --------------------------------------------------- |
| 섹션 배경             | `#2962E7`                                           |
| 섹션 높이 / 수직 패딩 | `750px` / `150px`                                   |
| 카드 컨테이너         | `1280px`, 3열, `x=320px`, `y=326.5px`               |
| 카드 간격             | `30px`                                              |
| 카드 크기             | 약 `406.67 × 270px`                                 |
| 카드 반경             | `12px`                                              |
| 이미지                | 카드 전체 `cover`                                   |
| 이미지 오버레이       | `rgba(0, 0, 0, 0.4)`                                |
| 카드 제목             | Pretendard Bold, `24px`, white                      |
| 카드 설명             | Pretendard Regular, `18px / 24px`, `-0.18px`, white |
| 제목·설명 간격        | `18px`                                              |

## 에셋 매핑

- `294:1026` → `public/assets/about/value-challenge.png`
- `294:1027` → `public/assets/about/value-passion.png`
- `294:1028` → `public/assets/about/value-customer.png`

## 반응형 추론

- Figma에는 데스크톱 노드만 제공됨.
- `1100px` 이하에서는 기존 About 레이아웃 규칙을 유지해 1열, 카드 높이 `270px`로 전환.
- `760px` 이하에서는 카드 높이를 `240px`로 축소하고 이미지 `cover`와 중앙 정렬을 유지.

## 검수

- [x] Figma 원본과 1920px 구현 캡처 비교
- [x] 한국어·영어 콘텐츠와 순서 대조
- [x] DOM computed style 측정
- [x] 위치·간격·크기·색상 허용 오차 확인

### 실제 측정값

| 항목             | 실제 값                                                   | 차이                       |
| ---------------- | --------------------------------------------------------- | -------------------------- |
| 섹션             | `1920 × 750px`, `#2962E7`                                 | 일치                       |
| 카드 행          | `x=320px`, `y=326.5px`, `1280 × 270px`                    | 일치                       |
| 카드             | `406.656~406.672 × 270px`                                 | 소수점 렌더링 범위 내 일치 |
| 카드 간격 / 반경 | `30px` / `12px`                                           | 일치                       |
| 제목             | `24px`, `700`, `line-height: normal`                      | 일치                       |
| 설명             | `18px / 24px`, `-0.18px`                                  | 일치                       |
| 오버레이         | black `40%`                                               | 일치                       |
| 모바일           | `390px` viewport, 카드 `350 × 240px`, `scrollWidth=390px` | 추론값, overflow 없음      |

- 데스크톱 캡처: `C:/Users/ocube/.codex/visualizations/2026/08/28/01a0470f-f62e-7032-8bc7-93f7af8c4dc7/about-values-1920.png`
- 모바일 캡처: 같은 폴더의 `about-values-ko-390.png`, `about-values-en-390.png`
