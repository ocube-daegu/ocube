---
name: project-architecture-bootstrap
description: Turn a short project description and minimum specification into a proportionate application architecture, folder structure, route map, module boundaries, quality strategy, and implementation-ready scaffold.
---

# 프로젝트 구조 설계와 초기 구성

## 목적

- 사용자가 제공한 프로젝트 설명과 최소 스펙을 실행 가능한 프로젝트 구조로 구체화한다.
- 현재 요구사항에 필요한 수준으로만 설계하고, 가능성만을 위한 과도한 계층과 추상화를 만들지 않는다.
- 기존 프로젝트라면 현재 구조와 사용자 변경사항을 보존하고 점진적으로 개선한다.

## 최소 입력

가능한 범위에서 다음 정보를 사용한다. 일부가 없더라도 저장소와 요구사항에서 추론할 수 있으면 작업을 진행한다.

- 서비스 목적과 주요 사용자
- 핵심 화면 또는 사용자 흐름
- 필수 기능과 이번 범위에서 제외할 기능
- 선호 기술 스택 또는 반드시 지켜야 할 기술 제약
- 데이터 저장, 인증, 외부 API와 관리자 기능 여부
- 지원 기기, locale, SEO와 접근성 요구
- 배포 환경, 도메인, 정적·서버 실행 여부
- 일정, 운영 인원과 예상 확장 범위

## 정보가 부족할 때

- 저장소가 있으면 package, config, route, source, test와 deployment 파일을 먼저 조사한다.
- 되돌리기 쉬운 선택은 합리적인 기본값을 사용하고 가정으로 기록한다.
- 프레임워크, 인증, 데이터베이스, 결제, 호스팅처럼 이후 변경 비용이 큰 결정만 사용자에게 확인한다.
- 기술 선택을 유행이나 개인 취향으로 정하지 말고 요구사항, 운영 환경과 팀 역량을 근거로 결정한다.
- 사용자가 기술을 지정했다면 명백한 충돌이나 보안 문제가 없는 한 우선한다.

## 설계 원칙

- 기능 경계를 중심으로 응집도는 높이고 기능 간 직접 의존은 줄인다.
- page, feature, shared UI, domain data, service, config와 utility의 책임을 구분한다.
- 두 곳 이상에서 실제로 반복되기 전에는 성급하게 공통 추상화를 만들지 않는다.
- 범용 `utils`, `common`, `components` 폴더에 서로 무관한 코드를 몰아넣지 않는다.
- route component는 조립과 데이터 연결을 담당하고 복잡한 UI와 비즈니스 규칙은 feature로 분리한다.
- 서버 전용 코드, client code, secret과 공개 환경 변수를 명확히 분리한다.
- import 방향과 public API를 정해 순환 의존과 깊은 내부 import를 방지한다.
- 디자인 토큰, 공통 레이아웃과 접근성 기본 동작은 프로젝트 초기에 일관되게 정의한다.
- 정적 사이트, SSR, API 서버 등 실제 배포 방식에 맞지 않는 구조를 만들지 않는다.

## 반드시 결정할 구조

### 애플리케이션 경계

- frontend, backend, worker, admin과 shared package가 실제로 필요한지 판단한다.
- 단일 앱으로 충분하면 monorepo나 microservice를 도입하지 않는다.
- monorepo가 필요하면 앱 간 공유 대상과 독립 배포 단위를 먼저 정의한다.

### Route와 화면

- 공개·인증·관리자 route를 구분하고 route map을 작성한다.
- locale, dynamic segment, error, loading, not-found와 layout 경계를 정한다.
- SEO가 필요하면 metadata, canonical, Open Graph, sitemap과 robots 책임 위치를 포함한다.

### 데이터와 상태

- 서버 데이터, URL 상태, form 상태, 일시적인 UI 상태와 전역 client 상태를 구분한다.
- 기존 프레임워크 기능으로 충분하면 별도 상태 관리 라이브러리를 추가하지 않는다.
- API client, schema validation, error mapping, cache와 mock 경계를 정의한다.
- 데이터베이스가 있으면 핵심 entity, 관계, migration과 seed 전략을 설명한다.

### UI와 콘텐츠

- typography, color, spacing, breakpoint와 공통 interaction을 token으로 관리할 위치를 정한다.
- 공통 layout과 feature 전용 component의 경계를 설명한다.
- 다국어라면 dictionary, locale routing, fallback과 번역 키 타입 전략을 포함한다.
- CMS 또는 정적 콘텐츠를 사용할 경우 source of truth와 업데이트 흐름을 정한다.

### 품질과 운영

- format, lint, typecheck, unit, integration, E2E와 visual QA의 실행 위치를 정한다.
- `test-case-generation`, `automated-ui-qa`와 `visual-qa-verification` 규칙을 연결한다.
- 환경 변수의 schema, example 파일, secret 관리와 환경별 설정 방식을 정의한다.
- logging, error reporting, analytics, backup과 rollback은 실제 운영 요구가 있을 때 포함한다.
- CI 단계와 배포 전 필수 gate를 명시한다.

## 산출물

설계 결과에는 최소한 다음 내용을 포함한다.

1. 요구사항 요약과 명시적 가정
2. 선택한 기술과 선택 이유
3. 최상위 폴더 tree와 각 폴더의 책임
4. route map과 주요 사용자 흐름
5. component, feature, data와 service 의존 방향
6. 데이터·상태·API 처리 방식
7. 테스트 전략과 배포 흐름
8. 환경 변수와 보안 경계
9. 초기 구현 순서와 단계별 완료 조건
10. 현재 제외한 항목과 확장이 필요한 시점

- 기존 문서 위치가 있으면 재사용하고, 없으면 `docs/architecture.md` 또는 프로젝트에 맞는 architecture 문서를 만든다.
- 복잡한 의존 관계가 있을 때만 간결한 diagram을 사용한다.
- 폴더 tree에는 의미 없는 placeholder 폴더를 미리 만들지 않는다.

## Scaffold 실행

- 사용자가 구조 설계만 요청했으면 문서와 제안만 만들고 package 설치나 대규모 파일 생성을 하지 않는다.
- 프로젝트 생성 또는 구현까지 요청했으면 승인된 구조를 기준으로 최소 실행 가능한 scaffold를 만든다.
- 공식 generator가 있으면 검증된 옵션으로 사용하고 생성 결과를 현재 요구에 맞게 정리한다.
- dependency를 추가하기 전에 플랫폼 기본 기능과 기존 dependency로 해결 가능한지 확인한다.
- 예제 secret, 실제 계정 정보와 배포 credential을 source에 기록하지 않는다.
- 생성 후 최소 route 실행, import resolution, typecheck와 production build를 검증한다.

## 변경과 검증

- 구조를 변경하기 전 기존 import, route, test, asset과 deployment 영향을 조사한다.
- 이동과 이름 변경은 작은 단위로 수행하고 각 단계에서 동작을 확인한다.
- 사용하지 않는 기존 파일을 발견해도 현재 구조 변경과 무관하면 임의로 삭제하지 않는다.
- 경로나 build 동작을 변경했으면 production build와 대표 route를 실제로 확인한다.
- 구조 변경 후 architecture 문서, 실행 명령과 새 파일 생성 위치가 코드와 일치해야 한다.

## 완료 보고

- 최종 구조, 핵심 결정, 사용한 가정과 검증 결과를 요약한다.
- 아직 결정되지 않은 고비용 선택과 추후 확장 조건을 별도로 밝힌다.
- 확인하지 않은 외부 서비스와 배포 환경을 검증했다고 표현하지 않는다.
