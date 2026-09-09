---
name: automated-ui-qa
description: Turn approved frontend test cases into maintainable automated checks, run them in a real browser, repair regressions within scope, and report evidence by test case.
---

# 자동 UI 테스트와 재검증

## 시작 전

- `test-case-generation` 규칙으로 만든 TC 또는 사용자가 제공한 acceptance criteria를 기준으로 테스트한다.
- package scripts, Playwright 설정, 테스트 helper와 기존 naming convention을 먼저 재사용한다.
- 현재 Git 상태를 확인하고 사용자의 기존 변경사항과 관련 없는 실패를 분리한다.
- 외부 계정, 결제, 실제 메일 발송처럼 부작용이 있는 동작은 사용자 승인과 전용 테스트 환경 없이 실행하지 않는다.

## 자동화 구현

- 가능한 경우 Playwright의 role, label, heading과 visible text 기반 locator를 사용한다.
- route, locale와 viewport 반복은 parameterized test로 구성해 중복 코드를 만들지 않는다.
- 임의의 `sleep` 대신 요소 상태, URL, animation 종료 또는 network 상태를 기다린다.
- 스크린샷 비교는 안정화할 영역과 마스킹 대상을 명시하고 시간, 영상, 외부 광고 같은 비결정적 요소를 제외한다.
- 픽셀 전체 일치만으로 판정하지 말고 bounding box, computed style, overflow와 실제 사용자 동작 assertion을 함께 사용한다.
- 테스트 전용 attribute는 접근 가능한 selector로 해결할 수 없을 때만 추가한다.

## 실행 순서

1. format, lint와 typecheck 등 저장소의 통합 정적 검사를 실행한다.
2. route, metadata, 정적 export 또는 배포 동작에 영향이 있으면 production build를 실행한다.
3. 변경 범위와 직접 연결된 unit·component·E2E 테스트부터 실행한다.
4. 실제 브라우저에서 route, locale와 viewport 매트릭스를 실행한다.
5. console error, hydration error, 실패한 요청과 horizontal overflow를 수집한다.
6. 인터랙션, keyboard, focus-visible, reduced motion과 touch 조건을 검증한다.
7. Figma 또는 기준 이미지가 있으면 `visual-qa-verification` 규칙으로 동일 viewport를 비교한다.

## 실패 처리

- 실패를 제품 결함, 테스트 결함, 환경 결함과 기존 범위 밖 결함으로 분류한다.
- 제품 결함은 사용자 요청 범위 안에서 원인을 수정하고 관련 TC와 회귀 TC를 다시 실행한다.
- 테스트 결함은 selector, timing 또는 오래된 기대 결과의 근거를 확인한 뒤 수정한다.
- 환경 결함을 assertion 완화나 무조건적인 retry로 숨기지 않는다.
- 같은 수정·재실행 순환을 통과할 때까지 완료로 보고하지 않는다.
- 관련 없는 기존 실패는 임의로 수정하지 말고 재현 조건과 영향을 별도로 보고한다.

## 증거와 정리

- 각 TC에 `PASS`, `FAIL`, `BLOCKED`, `MANUAL` 상태와 실행 환경을 기록한다.
- 실패 시 기대 결과, 실제 결과, 재현 route·locale·viewport와 핵심 오류를 남긴다.
- screenshot, trace와 report는 저장소의 기존 output 경로를 사용하고 임시 산출물을 source와 함께 commit하지 않는다.
- 테스트를 위해 실행한 서버와 생성한 임시 파일은 작업 후 안전하게 정리한다.
- 확인하지 않은 브라우저나 외부 연동을 문제없다고 단정하지 않는다.

## 완료 보고

- 전체 TC 수와 상태별 개수를 요약한다.
- 실행한 명령, 검사한 route·locale·viewport와 수정한 결함을 명시한다.
- 남은 수동 검증, 외부 서비스 의존성과 범위 밖 실패를 구분한다.
- 모든 자동 검사가 통과했더라도 시각적 완성도처럼 사람의 판단이 필요한 항목은 별도로 표시한다.
