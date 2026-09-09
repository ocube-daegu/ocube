---
name: figma-visual-qa
description: OCUBE에 이미 구현된 화면을 사용자가 제공한 Figma `/design/` URL·Node ID와 같은 viewport에서 비교하고, 시각적 차이를 찾아 React·Tailwind CSS Module 코드와 에셋을 보정한 뒤 다시 검증할 때 사용한다. 신규 화면의 최초 구현이나 Figma 입력 없는 일반 UI 수정에는 사용하지 않는다.
---

# OCUBE Figma 시각 비교와 보정

## 작업 범위

- 이 스킬은 기존에 렌더링되는 화면의 후속 시각 QA와 추가 퍼블리싱을 담당한다.
- 화면이 아직 구현되지 않았다면 `figma-implementation`으로 전환한다.
- 디자인 원본은 Figma Node, 사용자 노출 콘텐츠와 내부 데이터 원본은 `demo/`의 대응 페이지로 유지한다. `demo/`는 읽기 전용이다.
- 사용자의 기존 변경사항을 보존하고, 비교 대상과 무관한 리팩터링은 하지 않는다.
- 사용자가 로드맵 ID를 언급하거나 진행 상태를 요청한 경우에만 `ROADMAP.md`를 읽고 갱신한다.

## 입력 해석

- `https://figma.com/design/<fileKey>/<name>?node-id=123-456` 형식에서는 file key와 `123:456`을 추출한다.
- URL 다음 메시지로 Node ID만 전달되면 가장 최근 URL과 결합한다. 새 URL을 받으면 이전 URL을 교체한다.
- URL 없이 Node ID만 처음 제공된 경우에만 Figma URL을 요청한다.
- 비교할 route는 사용자의 요청, Figma 프레임 이름, 기존 `docs/figma/` 스펙과 `src/app` 경로에서 찾는다. 둘 이상의 실제 화면으로 해석될 때만 짧게 확인한다.
- 데스크톱·모바일 Node가 함께 제공되면 모두 비교한다. 하나만 제공되면 해당 viewport를 필수 기준으로 삼고 다른 breakpoint는 회귀 여부만 확인한다.

## 기준 자료 수집

1. Figma `get_design_context`를 호출하기 전에 플러그인의 `figma-design-to-code` 지침을 반드시 읽는다. 사용할 수 없으면 Figma 호출을 중단하고 연결 문제를 알린다.
2. `get_design_context`에는 `clientFrameworks: "next.js,react"`, `clientLanguages: "typescript,html,css"`를 전달한다.
3. 전체 Node 스크린샷을 가져오고 프레임 크기, auto-layout, grid, 간격, 타이포그래피, 색상, 효과, radius와 에셋 정보를 기록한다.
4. 전체 컨텍스트에 값이 부족할 때만 `get_metadata`로 하위 Node를 찾고 필요한 하위 Node를 추가 조회한다. 디자인 변수가 실제로 쓰인 경우에만 `get_variable_defs`를 호출한다.
5. 로컬 화면 검증 전 `browser:control-in-app-browser` 지침을 읽고, 이미 실행 중인 개발 서버가 있으면 재사용한다. 없으면 저장소의 기존 개발 명령으로 서버를 시작한다.
6. Figma 프레임과 정확히 같은 viewport에서 대상 route를 캡처한다. 한국어·영어가 모두 제공되는 route라면 콘텐츠 줄바꿈과 레이아웃 회귀를 두 locale에서 확인한다.

## 차이 판정

Figma 캡처와 구현 캡처를 나란히 보고, 필요한 경우 실제 DOM의 bounding box와 computed style을 측정한다. 다음 순서로 차이를 정리한다.

1. 누락되거나 추가된 섹션·컴포넌트
2. 전체 프레임, 컨테이너, grid, 정렬과 섹션 높이
3. margin, padding, gap, 요소 크기와 위치
4. 글꼴, 크기, 굵기, 행간, 자간과 줄바꿈
5. 색상, border, radius, shadow, opacity와 배경
6. 이미지·아이콘의 원본, 비율, crop과 object-position
7. hover, focus, active, 메뉴·슬라이드 상태와 breakpoint별 동작

각 항목을 다음 중 하나로 표시한다.

- `수정`: Figma와 구현의 확인된 불일치
- `의도된 차이`: `demo/` 콘텐츠나 locale 차이처럼 유지해야 하는 차이
- `환경 차이`: 폰트 로딩, 브라우저 렌더링 등 코드만으로 확정할 수 없는 차이
- `미확인`: 접근 제한이나 누락된 에셋 때문에 검증하지 못한 차이

스크린샷의 인상만으로 값을 추측하지 않는다. Figma 값, DOM 실측값, 기존 디자인 토큰 순으로 근거를 사용한다.

## 추가 퍼블리싱

- 우선순위가 높은 구조·레이아웃 차이부터 작은 단위로 수정하고 같은 viewport에서 다시 캡처한다.
- 기존 공통 컴포넌트와 토큰을 재사용한다. 시각 컴포넌트는 `ui-styling`, 경로나 레이아웃 변경은 `architecture`, 번역 변경은 `i18n` 규칙을 함께 적용한다.
- Figma 참조 코드를 그대로 복사하지 않고 현재 Next.js·React 구조와 Tailwind `@apply` 기반 CSS Module에 맞춘다.
- Figma 전체 스크린샷을 배경으로 사용하지 않는다. 원본 에셋을 받을 수 있으면 적절한 `public/assets/<feature>` 경로에 저장하고 중복 파일을 만들지 않는다.
- 콘텐츠 차이를 CSS로 숨기거나 Figma 문구로 덮어쓰지 않는다. 콘텐츠는 `demo/` 대응 데이터와 `ko`·`en` 사전을 따른다.
- 정적 Node만으로 새로운 인터랙션을 추측해 추가하지 않는다. 기존 동작이 디자인과 충돌할 때는 시각 상태만 보정하고 남은 판단을 보고한다.

## 반복 검증

1. 수정 후 동일 viewport와 동일 UI 상태에서 다시 캡처한다.
2. 주요 구조의 위치·크기·간격은 2px 이내를 기본 허용 범위로 삼는다. 타이포그래피, 명시된 색상과 radius는 Figma 값과 일치시킨다.
3. 폰트 안티앨리어싱이나 이미지 디코딩처럼 환경에 따른 픽셀 차이는 수치와 원인을 기록하고 결함으로 위장하지 않는다.
4. 수정 때문에 다른 locale, breakpoint, focus 상태, 콘솔 또는 네트워크 오류가 생기지 않았는지 확인한다.
5. 눈에 띄는 차이나 허용 범위를 넘는 실측 차이가 남으면 수정과 캡처를 반복한다. 확인하지 않은 항목을 완료로 표시하지 않는다.

## 기록과 완료 게이트

- 기존 `docs/figma/<route-or-frame>.md`가 있으면 `시각 QA` 섹션을 갱신하고, 없으면 같은 규칙으로 문서를 만든다.
- Figma URL, file key, Node ID, route, 기준 viewport, 비교한 locale과 UI 상태를 기록한다.
- 수정 전 차이, 적용한 변경, 수정 후 실측값, 의도된 차이와 미확인 항목을 남긴다.
- 소스나 설정을 수정한 뒤 `npm run check`를 실행한다. 경로나 프로덕션 빌드 동작을 변경했다면 `npm run build`도 실행한다.
- 최종 보고에는 수정한 파일과 에셋, 해결한 차이, 남은 차이와 검증 결과를 포함한다. Figma 접근 실패나 누락 에셋으로 비교를 끝내지 못했다면 완료라고 표현하지 않는다.
