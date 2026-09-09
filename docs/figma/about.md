# About Ocube — Figma implementation spec

- Figma URL: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=113-12341
- File key: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node ID: `113:12341`
- 기준 viewport / frame: `1920 × 6641`
- 구현 route: `/ko/about.html`, `/en/about.html`
- 콘텐츠 원본: `demo/src/app/(site)/about/page.tsx`, `demo/src/app/(en)/en/about/page.tsx`, `demo/i18n/about.json`

## 섹션 매핑

| Figma section      | 위치 / 크기                                                        | 콘텐츠 매핑                                                                                                                |
| ------------------ | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Hero               | `y 0`, `1920 × 1080`                                               | demo About hero의 eyebrow·3줄 title·description 사용                                                                       |
| CEO Greeting       | `y 1080`, `h 994`, container `1300`, `py 150`                      | demo CEO 인사말 문단과 서명 사용                                                                                           |
| Vision             | `y 2074`, stage `h 1080`                                           | Figma의 배치와 사용자 지정 이미지 순서에 따라 Core Value·Vision 2030·Mission·Slogan을 4개 스크롤 장면으로 구성             |
| Core Value         | `y 3154`, `h 750`, container `1280`, card `406.67 × 277`, gap `30` | demo Challenge·Passion·Customer 순서 사용                                                                                  |
| Corporate Identity | `y 3904`, `h 1894`, container `1280`                               | demo Identity·Symbol Mark·Slogan 사용. Logo Type 설명은 demo에 대응 필드가 없어 Figma 문구를 보조 원본으로 사용 (`미확인`) |
| Footer             | `y 5798`, `h 843`                                                  | 기존 `SiteFooter` 공통 컴포넌트 사용                                                                                       |

표의 위치는 Figma 정적 frame 기준이다. 실제 구현은 Vision에 `300vh` scroll track을 두므로 `1920 × 1080` viewport에서 Core Value 이후 섹션이 Figma보다 `2160px` 아래에 위치한다.

## 디자인 값

- Hero: `1080px`, 이미지 cover, 검정 overlay `40%`, 중앙 정렬, eyebrow `24/semibold`, title `64/82/bold`, description `24/34`.
- 공통 section heading: eyebrow `18/medium`, 제목 `48/60/bold`, 간격 `12`.
- CEO: heading 아래 `91px`, 이미지 `500 × 510`, copy 시작 간격 `100px`, 본문 `18/24`, signature `124 × 41`.
- Vision: scroll track `300vh`, sticky stage `100dvh` (`1920 × 1080`에서 `1080px`); 배경 이미지 cover, 검정 overlay `30%`; 중앙 콘텐츠 폭 `591`, eyebrow `18`, 제목 `48/60`, message·description `32/48`; 우측 선택 영역 폭 `80`, 화면 우측 `80`, 활성 선 `48`, 비활성 선 `28`.
- Core Value: 배경 `#2962e7`, `py 150`, heading-card 간격 `80`, 카드 흰색, radius `12`, padding `40px 30px`, icon tile `72`, 카드 내부 gap `30`.
- CI: 흰색, `py 150`, heading-content 간격 `80`; logo board `625 × 261`, gap `30`, board 배경 `#f5f6f9`; detail label `300`, column gap `60`; body `18/30`, detail group 간격 `80`.
- 색상: primary `#2962e7`, title `#222`, body `#615d59`, muted board `#f5f6f9`, border `#ddd`.
- radius: value card `12`, icon tile `8`.

## 에셋 매핑

- `hero.jpg`: Figma raw image `4096 × 2731`; Hero와 CEO 이미지에 공용.
- `ci-horizontal.png`: `330 × 100`; `ci-symbol.png`: `165 × 165`.
- `symbol-mark.png`: `521 × 180`; `logo-type.png`: `480 × 50`; `slogan.png`: `505 × 42`.
- `signature.png`: `124 × 41`.
- Core Value 아이콘은 Figma 카드 순서대로 `value-challenge.svg` (`113:12425`), `value-passion.svg` (`113:12434`), `value-customer.svg` (`113:12443`)를 매핑한다.
- `greeting-glow.svg`: CEO 배경의 `2442 × 2442` gradient ellipse.
- `vision-boardroom.jpg`: Figma `188:106`의 원본 이미지 `4096 × 2869`.
- 장면 이미지는 01 Figma 원본 `vision-boardroom.jpg`, 02 사용자 제공 `assets/company/vision.png`, 03 `mission.png`, 04 `slogan.png` 순서로 사용한다.

## 반응형·동작

- Figma는 desktop Node만 제공됨.
- `1100px` 이하에서 CEO를 1열, 핵심 가치와 CI logo board를 1열로 전환 (`추론`: 기존 사이트 breakpoint).
- `760px` 이하에서 section padding·타이포·카드 padding을 축소하고 CI detail label/content를 1열로 전환 (`추론`). Vision stage는 `100dvh`, 선택 영역을 하단 가로형으로 전환하고 각 버튼에 최소 `44px` 터치 영역을 둔다 (`추론`).
- Hero는 기존 `SubpageHero`의 공통 진입 동작을 재사용한다. Vision은 demo와 같이 `300vh` 구간에서 `100dvh` stage를 sticky로 고정하고 진행률을 4등분해 01→04를 전환한다. 04 구간이 끝나면 sticky가 풀리고 Core Value로 내려간다.
- Vision selector를 누르면 해당 장면의 scroll track 중앙으로 부드럽게 이동한다. 모션 감소 설정에서는 즉시 이동한다.
- `prefers-reduced-motion`에서는 Vision 장면 전환 transition을 제거한다.

## 검수 체크리스트

- [x] Figma 1920px screenshot과 전체 섹션 위치 비교
- [x] 한국어 콘텐츠를 demo 원본과 대조
- [x] 영어 콘텐츠를 demo 원본과 대조
- [x] desktop DOM/computed style 측정값 기록
- [x] mobile `390 × 844` overflow·터치 영역 확인
- [x] desktop/mobile 01→04 scroll 전환과 04 이후 sticky 해제 확인
- [x] `npm run check`
- [x] `npm run build`

## 검수 결과

- 2026-08-21: 기존 구현과 최신 Figma Node를 비교해 누락된 Vision stage를 추가했다. 최초 정적 구현에서는 Core Value·CI 시작점이 각각 `y 3154`, `y 3904`로 Figma와 일치했다.
- 후속 요청에 따라 Vision을 `300vh` scroll track과 `100dvh` sticky stage로 변경했다. 한국어 `1920 × 1080` 측정값은 track `3240`, stage `1080`, travel `2160`이다.
- Vision 중앙 콘텐츠는 `top 2513`, 우측 selector는 `top 2538`로 Figma의 `2514`, `2540`과 각각 `1px`, `2px` 이내다. 수평 좌표의 `15px` 차이는 브라우저 세로 scrollbar가 차지한 viewport 폭에서 발생한다.
- Figma Vision 문구에는 Core Value가 중복되어 있으나, 프로젝트 규칙에 따라 콘텐츠는 demo 원본의 Vision·Vision 2030·Mission·Slogan을 사용했다.
- 한국어·영어의 4개 버튼 상태, `aria-pressed`, 이미지 로딩을 확인했다. 모바일 `390 × 844`에서 실제 콘텐츠 폭 `375`, `scrollWidth 375`, 버튼 높이 `44`, track `2532`, stage `844`를 확인했다.
- 스크롤 진행률 `0.02/0.26/0.51/0.76`에서 각각 01/02/03/04가 활성화되고, track 종료 이후 stage와 Core Value가 함께 위로 이동하며 sticky가 해제됨을 확인했다.
- 첫 장면은 Figma 명칭에 맞춰 `Core Value / 핵심 가치`로 보정하고, 사용자 요청에 따라 전체 장면에 검정 overlay `30%`를 적용했다.
- Core Value 카드 문구를 Figma 원문인 `과감히 도전하십시오. / 책임은 회사가 집니다.`, `시작했으면 끝까지`, `답은 고객에게 있다.`로 보정했다. 영어는 같은 의미로 대응했다.
- Core Value의 한 줄 description에는 `24px` 상단 padding을 적용해 두 줄 description과 하단 기준을 맞췄다.
- Vision 슬라이드의 description은 줄바꿈 없이 한 줄로 표시한다.
- About hero 문구는 실제 demo 컴포넌트의 최신 내용인 `기술과 사람을 연결해 / 새로운 가치를 만듭니다.`와 대응 설명으로 갱신했으며, 영어도 `demo/i18n/about.json`의 대응 번역을 적용했다.
- `npm run check`와 `npm run build`를 통과했으며 `/ko/about`, `/en/about` 정적 페이지 생성을 확인했다.
- 공통 Header·Footer와 영문 문장 길이에 따른 전체 페이지 높이 차이는 해당 공통 컴포넌트 및 locale 콘텐츠의 기존 동작으로 유지한다.
