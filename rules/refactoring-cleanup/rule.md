---
name: refactoring-cleanup
description: Refactor a frontend project and remove proven-unused code, files, and assets without changing desktop, responsive, locale, or interaction behavior.
---

# 리팩터링과 정리

## 시작 전

- `git status`와 diff를 확인하고 기존 사용자 변경사항을 작업 기준으로 보존한다.
- 현재 동작, 공통 컴포넌트, route, locale과 responsive variant를 먼저 파악한다.
- 사용자가 요청하지 않은 디자인 변경을 리팩터링에 섞지 않는다.

## 리팩터링

- 두 곳 이상에서 반복되는 route locale 처리, class name 조합, layout 패턴과 데이터 변환을 공통화한다.
- 공통화가 조건 분기와 추상화 비용만 늘리면 기존 구조를 유지한다.
- 공통 카드의 모든 사용처에 같은 반응형 요구가 적용된다면 개별 페이지가 아니라 공통 컴포넌트에서 수정한다.
- 함수, helper, interaction에는 목적이나 lifecycle이 코드만으로 명확하지 않을 때 짧은 주석을 단다.
- JSX 렌더링, 단순 getter, 자명한 변수까지 주석으로 반복 설명하지 않는다.
- public export, 임시 변수, 중복 selector와 더 이상 도달하지 않는 코드를 정리한다.

## 삭제 기준

- 코드 파일은 import graph, dynamic import, route convention과 설정 참조를 확인한 뒤 삭제한다.
- 에셋은 TS/TSX뿐 아니라 CSS `url()`, metadata, manifest, sitemap, HTML과 문자열 조합 참조까지 검색한다.
- 이름이 낡았거나 현재 화면에 보이지 않는다는 이유만으로 삭제하지 않는다.
- 삭제 대상과 범위가 확실하지 않으면 유지하고 근거를 보고한다.
- 생성물, cache와 실패 screenshot은 source asset과 구분한다.

## 회귀 방지

- 리팩터링 전후 route 수, import reachability와 asset reference를 비교한다.
- lint, typecheck, production build와 대표 화면 검사를 실행한다.
- test가 실패하면 실제 회귀인지 현재 설계와 어긋난 오래된 assertion인지 구분한다. 테스트를 통과시키기 위해 올바른 UI를 되돌리지 않는다.
