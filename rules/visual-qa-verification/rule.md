---
name: visual-qa-verification
description: Verify responsive, localized frontend changes with real browser rendering, screenshots, layout measurements, production checks, and interaction smoke tests.
---

# 시각 검수와 동작성 검증

## 기본 검증

- 코드 검사만으로 UI 작업을 완료하지 않는다. 실제 브라우저 렌더링을 확인한다.
- 기본 viewport는 1440, 1024, 768, 390px이며 프로젝트 breakpoint가 있으면 함께 반영한다.
- 각 viewport에서 horizontal overflow, clipping, overlap, section boundary와 과도한 빈 공간을 확인한다.
- 캡처가 제공됐으면 같은 locale, route와 viewport를 재현해 수정 전후를 비교한다.

## 레이아웃 측정

- 카드 그룹은 top, height, 내부 list 시작점, CTA와 bottom gap을 비교한다.
- 중앙 정렬은 컨테이너가 아니라 실제 텍스트 줄의 중심축을 확인한다.
- 한 요소의 높이 변경 후 부모 section bottom과 다음 section top을 확인한다.
- 전체 document의 `scrollWidth` 검사만으로 내부 텍스트 overflow를 놓치지 않는다.

## 인터랙션

- Header menu, locale selector, CTA, carousel, scroll indicator와 Back to Top을 smoke test한다.
- hover만 보지 말고 focus-visible, keyboard와 touch 동작을 확인한다.
- `prefers-reduced-motion` 상태에서도 내용이 숨겨지지 않아야 한다.
- 모션을 끈 자동 테스트는 애니메이션 timing 검증을 대신하지 못하므로 필요한 경우 실제 모션도 수동 확인한다.

## 명령과 판정

- 저장소의 통합 check와 production build를 실행한다.
- Playwright 등 기존 테스트가 있으면 관련 suite를 실행한다.
- 실패 assertion이 현재 breakpoint 설계와 맞는지 확인한다. 오래된 테스트라면 실제 설계에 맞게 테스트를 갱신하고 회귀와 구분해 보고한다.
- 확인하지 않은 동작을 절대적으로 문제없다고 단정하지 않는다. 통과 범위와 남은 수동 검증 범위를 함께 말한다.
