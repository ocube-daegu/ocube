# OCUBE Corporate Website

Next.js, React, TypeScript, GSAP, Swiper로 구성한 오큐브 기업 홈페이지입니다.

## 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

## 주요 수정 위치

- 메뉴: `src/config/navigation.ts`
- 화면 문구와 이미지 경로: `src/data/`
- 메인 섹션: `src/components/home/`
- 공통 헤더·푸터·Hero: `src/components/layout/`
- 비즈니스·솔루션 화면: `src/components/business/`, `src/components/solution/`
- 스타일: `src/styles/`
- 사이트 메타데이터: `src/app/layout.tsx`

정적 자산은 `public/assets/` 아래에서 `fonts`, `icons`, `images`, `videos` 역할별로 관리합니다.

## 구조

상세한 폴더 역할과 확장 원칙은 [`docs/architecture.md`](docs/architecture.md)를 참고하세요.
