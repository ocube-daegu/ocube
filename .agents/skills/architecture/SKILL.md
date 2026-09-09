---
name: architecture
description: OCUBE 홈페이지의 폴더 구조, 새 페이지, App Router 경로·레이아웃, `[locale]`, 정적 export, sitemap·robots 또는 `out/`을 변경하거나 검토할 때 사용한다. 번역·스타일·인터랙션 전용 작업에는 사용하지 않는다.
---

# OCUBE 구조와 경로

## 구조

현재 구현을 먼저 확인하고 다음 역할 구분을 유지한다.

```text
src/
  app/[locale]/       경로 구성, 레이아웃, 메타데이터
  components/layout/  사이트 공통 레이아웃 컴포넌트
  config/             사이트 설정
  content/            번역 대상이 아닌 화면 데이터와 미디어 매핑
  features/<feature>/ 기능 전용 컴포넌트, 인터랙션, 타입
  i18n/               다국어 사전과 헬퍼
public/assets/         정적 에셋
demo/                  읽기 전용 참고본
```

- 용도가 불분명한 공용 폴더와 성급한 추상화를 만들지 않는다.
- 실제로 두 곳 이상에서 사용할 때 공통 코드로 분리한다.
- 빈 페이지, 빈 경로와 향후 사용을 가정한 폴더를 미리 만들지 않는다.
- 기본적으로 Server Component를 사용하고 브라우저 API가 필요한 곳에만 `"use client"`를 추가한다.

## 경로와 빌드

- 하나의 `src/app/[locale]`에서 `ko`와 `en`이 동일한 레이아웃과 페이지를 사용하게 한다.
- `(ko)`, `(en)` Route Group이나 언어별 중복 레이아웃을 만들지 않는다.
- 두 언어에서 동일한 상대 URL을 사용한다. 메인 경로는 `/ko/index.html`, `/en/index.html`이다.
- 경로를 추가할 때 정적 파라미터, 메타데이터, sitemap, 내비게이션과 언어 전환 링크의 영향을 함께 확인한다.
- 런타임 서버가 필요하지 않으므로 `output: "export"`를 유지한다.
- `out/`을 생성된 빌드 결과로 취급하고 직접 수정하지 않는다.
- 빌드 후 실제로 구현한 경로만 `out/`에 생성됐는지 확인한다.
