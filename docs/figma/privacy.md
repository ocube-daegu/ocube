# 개인정보처리방침 Figma 구현 스펙

## 원본

- Figma URL: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=203-2035
- File key: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node ID: `203:2035`
- 기준 viewport / 프레임: `1920 × 2723px`
- 콘텐츠 원본 route: `demo/src/app/(site)/privacy/page.tsx`, `demo/src/app/(en)/en/privacy/page.tsx`
- 콘텐츠 원본 파일: `demo/src/components/pages/privacy-page.tsx`, `demo/i18n/privacy.json`

## 섹션 매핑

- [x] 페이지 eyebrow와 제목
- [x] 현재 문의 방식 안내
- [x] 1~6번 개인정보 처리 항목과 표시 순서
- [x] 이메일·전화 연락처
- [x] 시행일
- [x] 문의 페이지 복귀 버튼
- [x] 공통 Header, Footer, Back-to-top

## 디자인 기준값

| 영역          | Figma 기대값                                          | 구현값                                    | 근거                          |
| ------------- | ----------------------------------------------------- | ----------------------------------------- | ----------------------------- |
| 전체 프레임   | 1920 × 2723px                                         | 1920px 기준 반응형 문서                   | Figma context/PNG             |
| Header        | 높이 86px, 흰 배경                                    | 공통 `SiteHeader` light tone, 86px        | Figma context + 기존 컴포넌트 |
| 본문 배경     | `#f5f6f9`                                             | `#f5f6f9`                                 | Figma context                 |
| 제목 블록     | top 236px, 폭 855px, gap 12px                         | main top 235px, max 855px, gap 12px       | Figma context                 |
| Eyebrow       | 18px Medium, `#2962e7`                                | 18px/Medium/`#2962e7`                     | Figma context                 |
| H1            | 48px/60px Bold, -0.96px                               | 48px/60px/Bold/-0.96px                    | Figma context                 |
| 본문 컨테이너 | top 409px, 폭 1280px                                  | 제목 아래 80px, max 1280px                | Figma context                 |
| 정책 카드     | 흰색, radius 18px, padding 80px, gap 40px             | 동일                                      | Figma context                 |
| 안내 상자     | `#f5f6f9`, border `#ddd`, radius 4px, 20×16px padding | 동일                                      | Figma context                 |
| 섹션 제목     | 21px/24.36px Semibold                                 | 동일                                      | Figma context                 |
| 본문          | 16px/25.92px, -0.16px                                 | 동일                                      | Figma context                 |
| 섹션 간격     | 40px                                                  | 40px                                      | Figma context                 |
| 복귀 버튼     | 261×60px, border 2px `#2962e7`, radius 50px           | 동일                                      | Figma context + 기존 SVG 에셋 |
| Footer        | top 1880px, 높이 843px                                | 공통 `SiteFooter`; main min-height 1880px | Figma context + 기존 컴포넌트 |

## 반응형 추론

Figma에는 데스크톱 Node만 있다. 기존 breakpoint를 따라 1100px 이하에서 카드 padding과 본문 여백을 축소하고, 767px 이하에서는 20px 화면 여백·24px 카드 padding·36px H1을 적용한다. 문서 읽기 순서와 모든 콘텐츠는 데스크톱과 동일하게 유지한다.

## 검수

- [x] 1920px Figma PNG와 구현 캡처 비교
- [x] 1440px 레이아웃 확인
- [x] 1024px 레이아웃 확인
- [x] 768px 레이아웃 확인
- [x] 390px overflow·텍스트 잘림 확인
- [x] ko/en 콘텐츠 매핑 확인
- [x] DOM computed style 기대값/실제값 기록

## 최종 DOM 측정 (2026-08-24)

| 항목              |     Figma | 1920px 실제 |    차이 |
| ----------------- | --------: | ----------: | ------: |
| Header 높이       |      86px |        86px |     0px |
| 제목 top          |     236px |       236px |     0px |
| 본문 컨테이너 top |     409px |       409px |     0px |
| 본문 컨테이너 폭  |    1280px |      1280px |     0px |
| 정책 카드 높이    |    1181px |   1180.86px | -0.14px |
| 안내 상자         | 1120×82px |   1120×82px |     0px |
| 본문 스택 높이    |     899px |    898.86px | -0.14px |
| 복귀 버튼         |  261×60px |    261×60px |     0px |
| Footer 시작       |    1880px |      1880px |     0px |
| Footer 높이       |     843px |    847.39px | +4.39px |

공통 `SiteFooter`의 Pretendard 실제 line box가 Figma 캔버스보다 4.39px 크게 계산된다. Footer 시작 위치와 내부 정렬은 일치하며, 공통 Footer를 강제로 잘라 다른 화면에 영향을 주지 않도록 기존 intrinsic height를 유지했다.

1440·1024·768·390px에서 ko/en 모두 `scrollWidth === clientWidth`이고 viewport 밖으로 벗어난 비고정 요소는 0개다.
