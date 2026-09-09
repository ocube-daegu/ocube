---
name: figma-ui-implementation
description: Implement a Figma screen in an existing React or Next.js project while preserving the project's content, components, assets, tokens, and responsive conventions.
---

# Figma UI 구현

## 원본 우선순위

- 레이아웃, 크기, 간격, typography, 색상, 이미지 배치는 지정된 Figma node를 따른다.
- 실제 문구, 데이터, 카드 순서와 회사 정보는 프로젝트의 기존 콘텐츠를 따른다.
- Figma의 placeholder 문구를 서비스 콘텐츠로 임의 확정하지 않는다.
- 구현 전에 대상 route, 기존 공통 컴포넌트, 디자인 토큰과 유사 페이지를 확인한다.

## 에셋

- 사용자가 임시 `assets/` 경로에 둔 파일은 프로젝트의 정적 에셋 규칙에 맞는 feature 폴더로 이동하고 코드에서 그 경로를 사용한다.
- 원본 이미지나 SVG가 있으면 스크린샷 crop 또는 비슷하게 다시 만든 에셋으로 대체하지 않는다.
- 전체 Figma frame 이미지를 페이지 배경으로 사용하지 않는다.
- 의미 있는 파일명을 사용하고 동일 에셋을 중복 저장하지 않는다.

## 구현

- Figma 생성 코드를 그대로 복사하지 말고 현재 컴포넌트, 타입, 스타일 구조에 맞게 변환한다.
- Header, Footer, Hero, button, card 등 기존 공통 구현을 먼저 재사용한다.
- hover, focus, active와 링크 동작까지 구현한다. 정적 화면만 비슷한 상태로 완료하지 않는다.
- 데스크톱 시안만 있으면 정보 위계와 기존 반응형 패턴을 기준으로 tablet·mobile을 추론한다.
- Figma에 없는 장식이나 인터랙션을 과도하게 추가하지 않는다.

## 검증

- Figma와 동일 viewport에서 캡처를 비교한다.
- 컨테이너, section spacing, grid, typography, crop, border, radius와 상태를 확인한다.
- 모바일과 반대 locale에서도 overflow와 회귀를 확인한다.
- 누락된 에셋이나 확인할 수 없는 값은 추론으로 숨기지 말고 보고한다.
