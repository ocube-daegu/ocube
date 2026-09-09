---
name: locale-layout-qa
description: Fix layout regressions caused by different translation lengths across locales, including wrapping, alignment, card height, overflow, and section boundaries.
---

# 다국어 레이아웃 QA

## 진단

- 같은 페이지를 모든 locale에서 동일 viewport와 스크롤 위치로 비교한다.
- 번역 길이, `nowrap`, 고정 width·height, flex/grid 축소, absolute positioning과 overflow 숨김을 먼저 확인한다.
- 한 언어에서만 제목이 중앙 정렬되거나 위치가 달라졌다면 locale selector보다 공통 레이아웃 규칙의 차이를 먼저 찾는다.
- 화면에 보이는 한 카드만 보지 말고 같은 공통 컴포넌트를 사용하는 전체 카드와 페이지를 확인한다.

## 수정

- 긴 번역을 잘라내거나 글자를 과도하게 줄여 맞추지 않는다.
- 문구 의미상 필요한 경우가 아니라면 임의 `<br>`로 줄바꿈을 맞추지 않는다.
- 일반 본문은 자연스러운 단어 단위 줄바꿈을 허용하고 `min-width: 0`, 적절한 max width와 자연 높이를 사용한다.
- 제목의 시각적 줄맞춤이 필요하면 `text-wrap`, 컨테이너 폭과 line-height를 먼저 조정한다.
- 같은 행의 카드는 grid stretch와 내부 column layout으로 높이와 CTA 기준선을 정렬한다.
- 한 요소의 높이를 바꾸면 부모 section과 다음 section 경계까지 확인한다.
- locale별 override는 공통 구조로 해결할 수 없는 typography 차이에만 최소 범위로 사용한다.

## 검증

- 각 locale을 1440, 1024, 768, 390px에서 확인한다.
- horizontal overflow뿐 아니라 텍스트 자식의 내부 overflow, 실제 줄 수와 bounding box도 확인한다.
- 카드 높이, list 시작점, CTA 위치와 하단 padding이 그룹 안에서 자연스러운지 비교한다.
- 수정하지 않은 locale과 desktop에 회귀가 있으면 완료하지 않는다.
