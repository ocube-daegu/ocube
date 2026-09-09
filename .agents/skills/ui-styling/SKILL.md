---
name: ui-styling
description: OCUBE 홈페이지의 React UI, Header·Footer, Tailwind CSS Module, 반응형·접근성·모바일 화면을 구현하거나 수정할 때 사용한다. 번역·경로·데모 동작 분석 전용 작업에는 사용하지 않는다.
---

# OCUBE UI와 스타일

## 컴포넌트

- 페이지를 의미 있는 섹션 컴포넌트로 나누어 해당 `src/features/<feature>`에 둔다.
- 헤더와 푸터는 역할별로 하나의 원본 컴포넌트만 유지하고 언어나 경로별로 복제하지 않는다.
- `SiteHeader`와 `SiteFooter`를 재사용하고, 메인 화면에 다른 시각 상태가 필요하면 props나 variant로 처리한다.
- 메인 전용 헤더나 푸터가 실제로 별도 역할로 필요하면 해당 역할도 하나의 구현만 두 언어에서 공유한다.

## Tailwind CSS Module

- 시각 요소가 있는 컴포넌트마다 대응하는 `*.module.css`를 만든다.
- JSX에서 CSS Module을 가져오고 의미가 드러나는 `styles.*` 클래스명을 사용한다.
- 모듈에서 `src/app/globals.css`를 적절히 `@reference`하고 Tailwind `@apply`를 중심으로 작성한다.
- `globals.css`에는 Tailwind import, 테마 토큰, 기본 스타일과 의도적으로 공유하는 최소 스타일만 둔다.
- Tailwind CDN이나 생성된 CSS를 HTML에 직접 넣지 않는다.
- CSS Module에서 관리할 스타일을 JSX의 긴 `className` 유틸리티 문자열로 작성하지 않는다.
- 키프레임, 복잡한 그라디언트, 생성 콘텐츠와 모션 감소 처리처럼 Tailwind로 명확히 표현하기 어려운 경우에만 일반 CSS를 사용한다.
- 임의 값을 추가하기 전에 기존 색상, 글꼴, 간격과 브레이크포인트 토큰을 재사용한다.

## 반응형과 접근성

- 데스크톱, 태블릿과 모바일 화면을 함께 구현한다.
- 가로 스크롤, 내비게이션, 글자 크기, 미디어 크롭, 간격과 터치 영역을 좁은 화면에서 확인한다.
- 키보드 focus, 의미 있는 HTML, 접근성 레이블과 정확한 ARIA 상태를 제공한다.
- `prefers-reduced-motion`을 존중한다.
