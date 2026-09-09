---
name: responsive-ui
description: Recompose an existing desktop website for tablet and mobile without a separate mobile design, preserving desktop behavior while reducing mobile clutter.
---

# 반응형 UI

## 핵심 방향

- PC 화면을 단순 축소하거나 모든 요소를 1열로 쌓지 않는다.
- desktop의 의도와 동작은 유지하고 tablet·mobile에서 정보 우선순위에 맞게 순서, 밀도, 이미지 비중과 노출 요소를 재구성한다.
- 프로젝트의 breakpoint, container, spacing, typography와 color token을 먼저 재사용한다.
- 모바일 전용 페이지 복제보다 기존 컴포넌트와 최소한의 variant를 우선한다.

## 모바일 판단

- 장식용 이미지, 반복 썸네일, 의미가 약한 아이콘은 읽기를 방해하면 숨긴다.
- 제품 이미지, 구조도, 차트처럼 정보 전달에 필요한 시각 자료는 유지하거나 읽기 좋은 형태로 바꾼다.
- 카드가 정사각형이어야 할 이유가 없다면 내용 길이에 맞는 자연 높이와 읽기 쉬운 list 형태를 우선한다.
- 큰 고정 height, min-width, absolute 위치와 과도한 여백을 작은 화면에서 해제한다.
- 스크롤 안내, carousel control 등 기존 동작은 UI가 깨졌다는 이유만으로 삭제하지 않는다. 기능을 유지한 채 배치만 고친다.
- 모바일 Header와 Footer는 desktop sitemap의 축소판으로 만들지 않는다. 역할이 중복되는 메뉴와 2depth는 제거하고 핵심 행동과 최소 정보만 남긴다.

## 텍스트와 카드

- 제목을 불필요하게 강제 개행하지 않는다.
- 카드 제목, 설명, list, CTA의 기준선과 하단 여백을 그룹 단위로 확인한다.
- 이미지 제거 후 남는 빈 영역과 고정 높이를 함께 정리한다.
- 가로 스크롤, clipping, overlap과 지나치게 긴 페이지를 허용하지 않는다.

## 검증

- 기존 breakpoint가 없다면 1440, 1024, 768, 390px을 기준으로 확인한다.
- 390px에서는 페이지 전체 스크롤 길이, 정보 밀도, 터치 영역과 섹션 사이 흐름을 본다.
- 기술적으로 깨지지 않는 수준이 아니라 각 viewport용으로 의도적으로 디자인된 화면인지 판단한다.
- 모바일 변경 후 PC 화면이 동일한지도 반드시 다시 확인한다.
