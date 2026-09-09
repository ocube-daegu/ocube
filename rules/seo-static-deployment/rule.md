---
name: seo-static-deployment
description: Configure SEO and static-site deployment for a multilingual corporate website, including metadata, social images, sitemap, robots, and post-deploy verification.
---

# SEO와 정적 배포

## 정보 수집

- 회사명, 서비스 설명과 대표 키워드는 기존 운영 사이트, 회사 자료와 현재 콘텐츠를 조사해 초안을 만들 수 있다.
- 법인명, 운영 도메인, 대표 연락처처럼 틀리면 안 되는 값은 코드의 단일 site config에서 관리한다.
- Google·Naver 소유확인 코드는 발급됐을 때만 추가한다. 소유확인 없이도 metadata, sitemap, robots와 OG 설정은 진행할 수 있다.

## SEO 구성

- 각 페이지에 고유 title과 description을 제공한다.
- canonical URL과 locale alternate URL을 함께 생성한다.
- Open Graph와 Twitter Card에 절대 URL로 해석 가능한 대표 이미지를 사용한다.
- OG 이미지는 1200×630을 기준으로 하고 logo는 검색 결과용으로 읽기 쉬운 정사각형 자산을 준비한다.
- 실제 route 목록을 단일 소스로 삼아 sitemap 누락과 존재하지 않는 URL을 방지한다.
- robots에서 sitemap URL과 crawler 허용 정책을 명시한다.
- 사이트 URL은 환경 변수로 덮어쓸 수 있게 하고 로컬 IP가 production metadata에 들어가지 않게 한다.

## 정적 export와 배포

- 정적 호스팅이면 server-only API와 runtime dependency를 사용하지 않는다.
- 빌드 결과 디렉터리는 생성물로 취급하고 직접 수정하지 않는다.
- 카페24 같은 일반 호스팅에는 결과 폴더 내부의 파일을 document root에 업로드한다.
- `.html` route, asset absolute path, sitemap과 robots가 호스팅 환경에서 실제로 열리는지 확인한다.

## 배포 후 검증

- 운영 URL에서 title, description, canonical, hreflang과 OG image를 확인한다.
- `/sitemap.xml`과 `/robots.txt`가 200 응답인지 확인한다.
- Google Search Console과 Naver Search Advisor 등록은 배포 후 별도 운영 단계로 안내한다.
