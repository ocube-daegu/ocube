---
name: git-delivery
description: Prepare, verify, commit, and push frontend changes while preserving unrelated user work and reporting exactly what was delivered.
---

# Git 전달

## 범위와 안전

- push, commit 또는 branch 변경은 사용자가 요청했을 때만 수행한다.
- 시작과 완료 전에 `git status`와 diff를 확인한다.
- 사용자의 기존 변경과 현재 작업을 구분하고 관련 없는 파일을 수정하거나 되돌리지 않는다.
- `reset --hard`, 강제 push와 광범위한 checkout은 명시적 승인 없이 사용하지 않는다.
- 저장소 ownership 경고가 나면 실제 경로와 소유자를 확인한 뒤 필요한 경우 정확한 경로만 `safe.directory`에 추가한다.

## 전달 전

- 불필요한 생성물, log, screenshot과 cache가 staging에 들어가지 않았는지 확인한다.
- source 변경은 저장소의 lint, typecheck와 format 검사를 통과시킨다.
- route, build, metadata 또는 정적 배포에 영향이 있으면 production build를 실행한다.
- UI 변경은 관련 viewport와 locale 검증 결과를 확인한다.

## Commit과 push

- 현재 작업을 설명하는 하나의 명확한 commit message를 사용한다.
- 사용자가 만든 관련 변경도 함께 push하라는 맥락이 명확하지 않으면 임의로 포함 범위를 넓히지 않는다.
- push 후 remote branch와 commit hash를 확인한다.
- 완료 보고에는 commit, branch, 검증 결과와 의도적으로 제외한 파일을 간단히 명시한다.
