# Locations

- Figma file: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node: `113:14253`
- Route: `/[locale]/location`
- Static output: `/ko/location.html`, `/en/location.html`

## Shared implementation

- `CompanyPageFrame` supplies the shared header, footer, and back-to-top behavior.
- `SubpageHero` supplies the shared company subpage hero transition and scroll cue.
- The existing company hero asset is reused because the Figma frame uses the same source image.

## Locations-specific implementation

- Three office cards reproduce the Figma 1280 px desktop content width, 540 px card height, and 620 × 420 map frame.
- The map frames use the same no-key Google Maps iframe approach as `demo/`, while retaining the Figma dimensions and corner radius.
- Korean and English office content comes from the corresponding demo location copy.

## Responsive inference

The supplied Figma node is desktop-only. Below 900 px, each card changes from a two-column layout to copy above the map while retaining the source image ratio.

## 시각 QA

- Figma URL: `https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=113-14253`
- File key / Node: `TrGTCJ4x9RT8mMaxQaY2G5` / `113:14253`
- Route: `/ko/location` (`/en/location` 회귀 확인)
- 기준: Figma frame `1920 × 4083`, 브라우저 viewport `1920 × 1080`, Hero 진입 완료 및 카드 ScrollReveal 완료 상태

### 수정 전 차이

- Hero 본문이 Figma의 `y=363`보다 아래에 배치되고 제목 자간이 `-2.88px`로 좁았다.
- 스크롤 큐가 세로 적층이었으며 Figma의 가로 `라인 + SCROLL`, 24px 간격, Medium 굵기와 달랐다.
- 사업장명 `(사옥)`, `M.` 연락처 행과 국내 전화 표기가 Figma 및 `demo/` 대응 콘텐츠와 달랐다.
- 카드 상세 라벨이 Regular(400)로 표시되어 Figma SemiBold(600)와 달랐다.
- 한국어 Footer가 자연 콘텐츠 높이로 847.39px가 되어 전체 페이지가 4087.39px였다.

### 적용 및 수정 후 실측

- Hero: eyebrow `y=363`, title `y=422`, description `y=534`; 제목 `64/82px`, 자간 `-1.28px`.
- Location: section `y=1080`, 높이 `2160px`; 제목 `y=1230`, `48/60px`.
- Cards: `y=1370/1960/2550`, 각 `1280 × 540`, 간격 `50px`, 지도 `620 × 420`, radius `12px`.
- Footer: `y=3240`, 높이 `843px`; 한국어 전체 페이지 높이 `4083px`.
- 영어 카드의 copy 영역에서 `scrollWidth === clientWidth`, `scrollHeight === clientHeight`를 확인했다.
- 한국어·영어 페이지 모두 브라우저 콘솔 warning/error가 없다.

### 의도된 차이와 환경 차이

- 지도는 `demo/`의 Google Maps iframe을 유지하므로 Figma의 정적 지도 이미지와 타일·라벨·컨트롤이 달라질 수 있다.
- Windows 브라우저의 15px 세로 스크롤바가 레이아웃 폭을 차지해 1280px 컨테이너의 실측 x는 `312.5px`이다. Figma의 x=`320px`과의 차이는 환경 차이이며 컨테이너 폭과 내부 치수는 일치한다.
- 제공된 Node가 한국어 데스크톱이므로 Footer의 843px 고정 높이는 해당 상태에만 적용하고, 더 긴 영어 Footer는 자연 높이를 유지한다.
