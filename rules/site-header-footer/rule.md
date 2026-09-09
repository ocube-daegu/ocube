---
name: site-header-footer
description: Refine shared website headers and footers across desktop and mobile, including active navigation, hover states, locale controls, and compact mobile information architecture.
---

# Header와 Footer

## Header

- 공통 Header는 locale이나 페이지별로 복제하지 않는다.
- PC submenu는 기본 상태를 비교적 얇은 weight와 절제된 크기로 두고 현재 URL과 일치하는 항목은 weight와 기존 primary color로 명확히 구분한다.
- active 판정은 문자열 포함이 아니라 route 구조와 locale prefix를 고려한다.
- 문의 버튼과 언어 선택 버튼 모두 hover, focus-visible, active 상태가 있어야 한다.
- hover 효과는 색상만이 아니라 border, background, icon 등 기존 디자인 시스템에서 자연스러운 피드백을 사용한다.
- 모바일 navigation이 열리고 닫힐 때 focus, ARIA 상태와 body scroll을 확인한다.

## Footer

- PC Footer 수정 요청이 아니면 PC 디자인과 레이아웃을 유지한다.
- 모바일 Footer에서 Header navigation과 중복되는 전체 sitemap, 2depth, accordion과 반복 화살표를 기본적으로 노출하지 않는다.
- 모바일은 logo, 핵심 지역·연락 정보, privacy, copyright와 Back to Top처럼 종료 구간에 필요한 최소 정보만 남긴다.
- desktop의 dark token 등 기존 색상을 재사용하고 임의 gradient나 새 색상 체계를 만들지 않는다.
- viewport 높이를 강제로 채우지 않고 콘텐츠에 맞는 compact한 높이를 사용한다.
- Back to Top은 다른 정보와 겹치지 않아야 하며 키보드로도 사용할 수 있어야 한다.

## 검증

- 현재 경로의 active 상태와 언어 전환 후 active 상태를 확인한다.
- mouse, keyboard와 touch 상태를 각각 확인한다.
- 390px Footer 전체를 캡처해 메뉴가 정보의 대부분을 차지하지 않는지 확인한다.
