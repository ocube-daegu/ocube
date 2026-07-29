# 프로젝트 구조

```text
src/
  app/                Next.js 라우트, 메타데이터, 전역 스타일 진입점
  components/
    home/             메인 페이지 섹션
    business/         비즈니스 페이지와 공통 비즈니스 블록
    solution/         솔루션 공통 렌더링과 페이지별 React 본문
    layout/           공통 헤더·푸터·서브페이지 Hero
    ui/               범용 UI 요소
  config/             내비게이션 설정
  data/               화면 콘텐츠와 자산 경로
  hooks/              모션과 UI 상태 로직
  styles/             화면별 스타일
  types/              TypeScript 콘텐츠 계약
public/assets/
  fonts/              웹폰트
  icons/              SVG 아이콘
  images/             브랜드·홈·비즈니스·솔루션 이미지
  videos/             메인 Hero 영상과 포스터
docs/                 개발·운영 문서
old/                  이전 사이트 보관본. 신규 코드에서 import하지 않음
```

## 확장 원칙

- 새 페이지는 `src/app/<route>/page.tsx`에 만들고 공통 레이아웃은 `src/components/layout`을 사용합니다.
- 메인 섹션 수정은 `src/components/home`에서 진행합니다.
- 화면 문구와 이미지 경로는 `src/data`에서 관리합니다.
- 롤링 구축 사례 카드는 `src/data/home-build-cases.ts`에서 관리합니다.
- 공통 모션은 `src/hooks`에서 관리합니다.
- 컴포넌트 간 콘텐츠 계약은 `src/types`에서 정의합니다.
- `old` 폴더는 참고 자료이며 신규 기능을 추가하지 않습니다.
