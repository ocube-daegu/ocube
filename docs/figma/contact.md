# 문의하기 Figma 구현 스펙

## 원본

- Figma URL: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=203-1879
- File key: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node ID: `203:1879`
- 기준 viewport / 프레임: `1920 × 4132px`
- 콘텐츠 원본 route: `demo/src/app/(site)/contact/page.tsx`, `demo/src/app/(en)/en/contact/page.tsx`
- 콘텐츠 원본 파일: `demo/src/components/pages/contact-page.tsx`, `demo/src/components/section/contact-form.tsx`, `demo/src/data/contact.ts`, `demo/i18n/contact.json`

## 섹션 매핑

- [x] Hero 제목·설명·SCROLL
- [x] 프로젝트 상담 요청 폼과 문의 유형 순서
- [x] 개인정보 동의·처리방침 링크·메일 작성 동작
- [x] 직접 연락 이메일·전화·거점
- [x] 공통 Header, Footer, Back-to-top

## 디자인 기준값

| 영역             | Figma 기대값                                      | 1920px 실제                                           | 근거                          |
| ---------------- | ------------------------------------------------- | ----------------------------------------------------- | ----------------------------- |
| 전체 프레임      | 1920 × 4132px                                     | 1920 × 4138.39px                                      | Figma context/PNG             |
| Header           | 1920×86px, white 15%, blur 5px                    | 1920×86px, 공통 overlay Header                        | Figma context + 기존 컴포넌트 |
| Hero             | 1920 × 1080px, overlay black 25%                  | 1920 × 1080px, overlay black 25%                      | Figma context                 |
| Hero copy        | top 363px, max 1280px, gap 30px                   | top 363px, 1280px, gap 30px                           | Figma context + DOM           |
| Hero eyebrow     | 24px/normal Semibold                              | 24px/36px Semibold                                    | Figma context + DOM           |
| Hero H1          | 64px/82px Bold, -1.28px                           | 64px/82px Bold, -1.28px                               | Figma context + DOM           |
| Hero description | 24px/34px                                         | 24px/34px                                             | Figma context + DOM           |
| 상담 섹션        | top 1080px, 1920×1586px, padding 150px, gap 80px  | top 1080px, 1920×1586px, padding 150px, gap 80px      | Figma metadata + DOM          |
| 상담 제목        | top 1230px, height 93px                           | top 1230px, height 93px                               | Figma metadata + DOM          |
| 상담 카드        | top 1403px, 1280×976px, radius 18px, padding 80px | top 1403px, 1280×976px, radius 18px, padding 80px     | Figma metadata + DOM          |
| 안내 상자        | 1120×58px, #e7f0fc, radius 4px                    | 1120×58px, rgb(231,240,252), radius 4px               | Figma metadata + DOM          |
| 입력 필드        | 1120×46px, border #ddd, 16px horizontal padding   | 1120×46px, border #ddd, 16px horizontal padding       | Figma metadata + DOM          |
| 문의 내용        | 1120×280px                                        | 1120×280px                                            | Figma metadata + DOM          |
| 제출 버튼        | top 2459px, 261×57px, #2962e7, radius 50px        | top 2459px, 261×57px, rgb(41,98,231), radius 50px     | Figma metadata + DOM          |
| 직접 연락        | top 2664px, 1920×625px, padding 150px, gap 80px   | top 2666px, 1920×625px                                | Figma metadata + DOM          |
| 연락 카드        | top 2987px, 414.67×152px, gap 18px, radius 8px    | top 2989px, 414.66–414.67×152px, gap 18px, radius 8px | Figma metadata + DOM          |
| 연락 아이콘      | 72×72px tile, rgba(41,98,231,.1), radius 8px      | 동일                                                  | Figma context + DOM           |
| Footer           | top 3289px, height 843px                          | top 3291px, height 847.39px                           | Figma context + 기존 컴포넌트 |

## 반응형 추론

Figma에는 데스크톱 Node만 있다. 기존 breakpoint를 따라 1100px 이하에서 카드 padding과 컨테이너 여백을 축소하고, 900px 이하에서는 직접 연락 카드를 1열로 전환한다. 600px 이하에서는 20px 화면 여백, 24px 폼 카드 padding, 축소된 hero 타이포그래피를 적용한다. 콘텐츠 순서와 폼 동작은 데스크톱과 동일하게 유지한다.

## 검수

- [x] 1920px Figma PNG와 구현 캡처 비교
- [x] 1440px 레이아웃 확인
- [x] 1024px 레이아웃 확인
- [x] 768px 레이아웃 확인
- [x] 390px overflow·텍스트 잘림 확인
- [x] ko/en 콘텐츠 매핑 확인
- [x] DOM computed style 기대값/실제값 기록

## 검수 메모 (2026-08-24)

- Figma의 상담 섹션은 `1080–2666px`, 직접 연락 섹션은 `2664–3289px`로 2px 겹쳐 배치되어 있다. 구현은 문서 흐름을 유지해 직접 연락과 Footer가 각각 2px 아래에서 시작한다. 허용 기준 2px 이내다.
- 공통 `SiteFooter`는 Pretendard 실제 line box 때문에 Figma보다 4.39px 높다. 다른 페이지와 하나의 Footer 구현을 공유하기 위해 강제로 자르지 않았다.
- 현재 `demo` 원본은 대표전화에 대구와 서울 번호를 모두 제공한다. Figma의 대구 번호만 있는 문구보다 콘텐츠 원본을 우선했으며, 1920px 카드에서 텍스트 하단은 카드 경계보다 16px 안쪽이라 overflow가 없다.
- ko/en 모두 1920·1440·1024·768·390px에서 `scrollWidth === clientWidth`이며 viewport 밖으로 벗어난 비고정 요소는 0개다.
- production `contact.html`에서 공통 Header, 필수 입력 검증, 개인정보 동의, 상태 안내와 `mailto:` 초안 작성 동작을 확인했다.
