# OCUBE Homepage

오큐브(OCUBE) 공식 홈페이지 개편 프로젝트입니다. Next.js App Router의 하나의 화면 구조를 한국어와 영어가 공유하며, 문의 폼은 서버 API에서 SMTP로 메일을 발송합니다.

`demo/`는 기존 화면과 콘텐츠를 확인하기 위한 읽기 전용 참고본입니다. 실제 서비스 코드는 저장소 루트의 `src/`에서 관리합니다.

## 주요 기능

- 한국어·영어 다국어 페이지 (`ko`, `en`)
- PC, 태블릿, 모바일 반응형 UI
- 비즈니스, 솔루션, 글로벌 파트너, 회사 소개, 구축 사례, 문의 페이지
- 공통 Header, Footer, Subpage Hero와 스크롤·캐러셀 인터랙션
- 페이지별 title, description, canonical, 언어 대체 URL, Open Graph 메타데이터
- `sitemap.xml`, `robots.txt` 생성
- Nodemailer 기반 문의 메일 발송 API
- 이미지 최적화와 콘텐츠 해시 기반 장기 캐시 에셋 생성
- Cafe24 Node.js 환경용 릴리스 압축 파일 생성

## 기술 스택

- Next.js 16 App Router
- React 19
- TypeScript 5 (strict mode)
- Tailwind CSS 4, CSS Modules
- Nodemailer
- ESLint, Prettier
- Playwright 시각·반응형 검사
- Husky Git hook

## 요구 환경

- Node.js 20.9 이상
- npm

## 시작하기

의존성을 설치합니다.

```bash
npm install
```

필요하면 `.env.example`을 복사해 `.env.local`을 만들고 운영 URL을 설정합니다.

```env
NEXT_PUBLIC_SITE_URL=https://www.ocube.co.kr
```

설정하지 않으면 `https://www.ocube.co.kr`이 기본값으로 사용됩니다. 이 값은 canonical, alternate, Open Graph, sitemap 등의 절대 URL 기준이 됩니다.

개발 서버를 실행합니다.

```bash
npm run dev
```

- 한국어 메인: `http://localhost:3000/ko/index`
- 영어 메인: `http://localhost:3000/en/index`
- 개발 서버는 `0.0.0.0:3000`에서 열리므로 같은 네트워크의 다른 기기에서도 개발 PC의 IP로 접속할 수 있습니다.
- 개발 시작 전에 해시 이미지 매니페스트를 자동으로 갱신합니다.

## npm 명령어

| 명령어                    | 설명                                                                         |
| ------------------------- | ---------------------------------------------------------------------------- |
| `npm run dev`             | 이미지 매니페스트를 갱신한 뒤 개발 서버를 `0.0.0.0:3000`에서 실행합니다.     |
| `npm run build`           | 이미지를 최적화하고 해시 에셋을 만든 뒤 프로덕션 `.next/` 빌드를 생성합니다. |
| `npm run release`         | lint, typecheck, build 후 `ocube-homepage.tar.gz` 배포 파일을 만듭니다.      |
| `npm run assets:optimize` | 원본 이미지를 WebP로 최적화하고 해시 에셋까지 갱신합니다.                    |
| `npm run assets:hash`     | WebP를 `public/_generated/`에 해시 이름으로 복사하고 매니페스트를 만듭니다.  |
| `npm run lint`            | 소스와 설정 파일의 ESLint 검사를 실행합니다.                                 |
| `npm run lint:fix`        | 자동 수정 가능한 ESLint 문제를 수정합니다.                                   |
| `npm run typecheck`       | TypeScript 타입 검사를 실행합니다.                                           |
| `npm run format`          | Prettier로 프로젝트 파일을 정리합니다.                                       |
| `npm run format:check`    | 파일 변경 없이 Prettier 준수 여부를 검사합니다.                              |
| `npm run check`           | 포맷, ESLint, TypeScript 검사를 순서대로 실행합니다.                         |
| `npm run visual:check`    | Playwright로 다국어·반응형 레이아웃을 검사합니다.                            |

Playwright를 처음 사용하는 환경에서는 Chromium 설치가 필요할 수 있습니다.

```bash
npx playwright install chromium
npm run visual:check
```

실패 스크린샷과 trace는 `tmp/playwright-results/`에 저장됩니다.

## URL과 App Router 구조

모든 화면은 `src/app/[locale]` 아래의 같은 페이지와 레이아웃을 공유합니다.

```text
/{locale}/{slug}
```

- 지원 locale: `ko`, `en`
- `src/app/[locale]/layout.tsx`의 `generateStaticParams()`가 두 locale을 빌드 대상으로 등록합니다.
- `dynamicParams = false`이므로 지원하지 않는 locale은 동적 페이지로 만들지 않습니다.
- 개발 환경에서는 `/ko/index`, `/en/solution-cubeon`처럼 접속합니다.
- `sitePath()`와 SEO 설정은 운영 링크를 `/ko/index.html`과 같은 `.html` 주소로 만듭니다. 운영 웹 서버는 이 주소를 대응하는 Next.js route로 rewrite할 수 있어야 합니다.

주요 slug는 다음과 같습니다.

- 비즈니스: `business-ax`, `business-embedded`, `business-si`
- 솔루션: `solution-cubeon`, `solution-dataq`, `solution-factoryq`, `solution-agentq`, `solution-qdrive`, `solution-evcp`, `solution-traffic`
- 글로벌 파트너: `license-qt`, `license-telit`, `license-toradex`, `license-visualon`, `license-tuxera`, `license-protopie`
- 회사 정보: `company`, `about`, `references`, `location`, `contact`, `privacy`

## 폴더 구조

```text
src/
  app/
    [locale]/             다국어 route, layout, 페이지 메타데이터
    api/contact/          문의 메일 발송 API
    globals.css           전역 스타일과 디자인 토큰
    sitemap.ts            sitemap.xml 생성
    robots.ts             robots.txt 생성
  components/
    layout/               Header, Footer, 공통 페이지 프레임
    ui/                   Hero, Scroll Reveal, Carousel 등 공통 UI
  config/                 사이트, SEO, SMTP, locale 링크 설정
  content/                번역과 분리된 이미지·링크·화면 설정
  features/               페이지·기능 단위 컴포넌트와 CSS Module
  generated/
    image-assets.ts       자동 생성되는 해시 이미지 매니페스트
  i18n/
    dictionaries/ko/      한국어 사전
    dictionaries/en/      영어 사전
    get-dictionary.ts     locale별 사전 선택
    route-locale.ts       route locale 검증
    types.ts              Locale 타입과 지원 locale 목록
  utils/                  범용 유틸리티
public/
  assets/                 원본 이미지, SVG, 영상, 폰트
  _generated/             빌드용 해시 이미지
scripts/                  이미지 처리, Figma 보조 도구, 릴리스 패키징
tests/visual/             Playwright 반응형·다국어 검사
docs/figma/               Figma 구현 및 QA 참고 문서
demo/                     기존 사이트 참고본(직접 수정하지 않음)
.next/                    프로덕션 빌드 결과(직접 수정하지 않음)
```

## 다국어 콘텐츠와 `getDictionary`

### 전체 흐름

```text
URL의 [locale]
  → requireRouteLocale / resolveRouteLocale
  → getDictionary(locale)
  → ko 또는 en 사전 선택
  → 페이지·feature가 필요한 섹션만 조회
  → 컴포넌트의 content prop으로 전달
```

`getDictionary`는 비동기 번역 로더가 아니라 이미 import된 한국어·영어 객체 중 하나를 동기적으로 반환하는 함수입니다.

```ts
// src/i18n/get-dictionary.ts
export function getDictionary(locale: Locale) {
  return locale === "en" ? en : ko;
}
```

`Locale`은 `"ko" | "en"`으로 제한됩니다.

```ts
export const locales = ["ko", "en"] as const;
export type Locale = (typeof locales)[number];
```

### 페이지에서 locale 검증하기

페이지 본문에서는 잘못된 locale을 404로 보내는 `requireRouteLocale()`을 사용합니다.

```tsx
import { requireRouteLocale, type LocaleRouteProps } from "@/i18n";
import { SolutionCubeonPage } from "@/features/solution-cubeon";

export default async function Page({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <SolutionCubeonPage locale={locale} />;
}
```

메타데이터 생성에서는 예외를 발생시키지 않는 `resolveRouteLocale()`을 사용합니다.

```tsx
export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};

  const content = getDictionary(locale).solutionCubeon;
  return createLocalizedPageMetadata({
    locale,
    slug: "solution-cubeon",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
  });
}
```

### feature에서 콘텐츠 가져오기

route는 검증된 locale만 feature에 전달하고, feature는 `getDictionary(locale)`에서 자기 페이지 영역만 꺼냅니다.

```tsx
import { getDictionary, type Locale } from "@/i18n";

export function SolutionCubeonPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).solutionCubeon;

  return (
    <section>
      <h1>{content.hero.title}</h1>
      <p>{content.hero.description}</p>
    </section>
  );
}
```

하위 컴포넌트의 콘텐츠 타입은 사전 구조에서 직접 추론할 수 있습니다. 별도 인터페이스를 중복해서 관리하지 않아 사전 구조가 바뀌면 TypeScript가 사용처를 함께 검사합니다.

```ts
type ArchitectureContent = ReturnType<typeof getDictionary>["solutionCubeon"]["architecture"];

type FeatureItem = ReturnType<typeof getDictionary>["solutionCubeon"]["features"]["items"][number];
```

### 번역 문구와 화면 설정 결합하기

문구는 사전에 두고, 페이지별 이미지 경로·색상·미디어 설정처럼 언어와 무관한 값은 가능한 한 `src/content`에 둡니다. 메인 화면은 `getHomeContent(locale)`에서 두 데이터를 배열 순서대로 결합합니다.

```ts
export function getHomeContent(locale: Locale) {
  const dictionary = getDictionary(locale);
  const messages = dictionary.home;

  return {
    ...messages,
    slides: messages.slides.map((slide, index) => ({
      ...slide,
      media: slideMedia[index],
    })),
  };
}
```

### 문구를 추가하거나 변경하는 방법

1. 해당 페이지의 한국어 파일과 영어 파일에 같은 키 구조를 추가합니다.
2. 새 페이지 사전 모듈이면 `dictionaries/ko/index.ts`와 `dictionaries/en/index.ts`에서 각각 import하고 최종 사전 객체에 등록합니다.
3. feature에서 `getDictionary(locale).페이지키`로 필요한 영역만 가져옵니다.
4. 표시 전용 하위 컴포넌트에는 전체 사전이 아니라 필요한 `content`만 전달합니다.
5. JSX에 한국어·영어 문구를 직접 하드코딩하지 않습니다.
6. 링크는 현재 locale을 유지하도록 `sitePath(locale, href)`를 사용합니다.
7. 두 언어의 키 누락과 레이아웃 차이를 `npm run typecheck`와 Playwright로 확인합니다.

공통 문구는 `common`, Header 메뉴는 `navigation`, Footer 문구는 `footer`, 페이지별 문구는 `businessAx`, `solutionCubeon`, `contact` 같은 최상위 키에서 관리합니다.

## 이미지 처리

화면에서는 `/assets/.../*.webp` 경로를 사용하지만, 빌드 시 `src/generated/image-assets.ts`가 이를 `public/_generated/`의 콘텐츠 해시 파일로 연결합니다.

```text
public/assets/example/hero.png
  → assets:optimize
public/assets/example/hero.webp
  → assets:hash
public/_generated/assets/example/hero.<hash>.webp
```

- 원본과 WebP는 `public/assets`에서 관리합니다.
- `src/generated/image-assets.ts`와 `public/_generated`는 스크립트로 생성하므로 직접 수정하지 않습니다.
- 최적화 대상은 `scripts/optimize-static-images.mjs`에서 관리합니다.
- 새 WebP를 추가하거나 삭제하면 `npm run assets:hash`로 매니페스트를 갱신합니다.
- `npm run dev`와 `npm run build`는 필요한 이미지 단계를 자동 실행합니다.

## 스타일과 컴포넌트

- 사이트 공통 색상과 typography는 전역 디자인 토큰을 우선 사용합니다.
- 페이지별 레이아웃과 반응형 스타일은 feature의 CSS Module에서 관리합니다.
- Header, Footer, Subpage Hero, 캐러셀처럼 여러 페이지에서 사용하는 요소는 `src/components`에서 공유합니다.
- 기본적으로 Server Component를 사용하고 브라우저 API, 상태, 이벤트가 필요한 컴포넌트에만 `"use client"`를 선언합니다.
- 클래스 조합은 `src/utils/class-names.ts`의 공통 유틸리티를 사용합니다.

## SEO

SEO 공통 설정은 아래 파일에서 관리합니다.

- 회사명·운영 URL·대표 이미지: `src/config/site.ts`
- 공통 및 페이지별 메타데이터: `src/config/metadata.ts`
- 언어별 title·description·keywords: `src/i18n/dictionaries/{locale}`
- 검색엔진 경로: `src/app/sitemap.ts`, `src/app/robots.ts`

페이지를 추가하거나 slug를 변경하면 두 언어의 메타데이터, canonical, alternate URL, sitemap, Header·Footer 링크와 언어 전환 경로를 함께 확인합니다.

## 문의 페이지

문의 폼은 `POST /api/contact`로 입력값을 보내고 서버의 Nodemailer가 문의 유형별 담당자에게 메일을 발송합니다.

```text
ContactForm
  → 필수값·개인정보 동의 확인
  → POST /api/contact
  → 서버 입력값 재검증·HTML 이스케이프
  → 문의 유형별 수신자 선택
  → SMTP 메일 발송
```

- 클라이언트 폼: `src/features/contact/contact-form.tsx`
- API route: `src/app/api/contact/route.ts`
- SMTP와 문의 유형별 수신자 설정: `src/config/smtp.ts`
- 사용자 안내 문구: `src/i18n/dictionaries/ko/contact.ts`, `src/i18n/dictionaries/en/contact.ts`

문의 API 때문에 현재 프로젝트는 순수 정적 export가 아니라 Node.js 런타임이 필요한 Next.js 애플리케이션입니다.

현재 SMTP 서버와 수신자는 `src/config/smtp.ts`의 상수를 직접 사용합니다. 따라서 `.env.example`의 `SMTP_*`, `CONTACT_RECIPIENT_EMAIL` 값만 변경해도 현재 동작에는 반영되지 않습니다. 환경 변수 방식으로 전환하려면 `src/config/smtp.ts`가 `process.env`를 읽도록 함께 수정해야 합니다. 운영 자격 증명은 저장소에 노출하지 말고 배포 환경의 secret으로 관리합니다.

## 검사 기준

소스나 설정을 변경한 뒤 다음 명령을 실행합니다.

```bash
npm run check
```

경로, 메타데이터, 이미지 파이프라인 또는 프로덕션 동작에 영향을 주는 변경은 빌드도 확인합니다.

```bash
npm run build
```

UI 및 다국어 레이아웃 변경은 1440, 1024, 768, 390px을 기준으로 검사합니다.

```bash
npm run visual:check
```

## 빌드와 Cafe24 배포 패키지

현재 빌드는 `out/` 정적 export가 아니라 `.next/` 서버 빌드를 생성합니다.

```bash
npm run release
```

`release`는 다음 순서로 동작합니다.

1. 기존 `ocube-homepage.tar.gz` 삭제
2. ESLint와 TypeScript 검사
3. 이미지 최적화 및 프로덕션 빌드
4. `.next`, `public`, `package.json`, `package-lock.json`, `next.config.ts`를 `ocube-homepage.tar.gz`로 압축

생성된 압축 파일은 Cafe24 Node.js 호스팅 서버에 수동 업로드하고 해제합니다. `.next/`와 `public/_generated/`는 생성 결과물이므로 직접 수정하지 않고, 소스를 변경한 뒤 다시 빌드하거나 릴리스 패키지를 생성합니다.

## 개발 시 주의사항

- 기존 사용자 변경사항을 보존합니다.
- `demo/`는 참고 용도로만 사용하며 직접 수정하지 않습니다.
- 한국어와 영어 사전은 항상 동일한 키 구조로 관리합니다.
- 사용 여부를 확인하지 않은 에셋이나 컴포넌트를 임의로 삭제하지 않습니다.
- 공통화는 실제로 두 곳 이상에서 사용하는 경우에만 적용합니다.
- 새 기능을 추가하기 전에 기존 공통 컴포넌트와 디자인 토큰을 먼저 확인합니다.
