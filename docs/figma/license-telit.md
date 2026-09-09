# Telit Cinterion Figma 구현 스펙

- Figma: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=113-14382
- File key: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node: `113:14382` (`Telit Cinterion`)
- 기준 프레임: 1920 × 3821px, 콘텐츠 폭 1280px
- 구현 경로: `/ko/license-telit.html`, `/en/license-telit.html`
- 콘텐츠 원본: `demo/src/app/(site)/license-telit/page.tsx`, `demo/src/app/(en)/en/license-telit/page.tsx`, `demo/i18n/license-telit.json`

## 섹션 매핑

| 섹션                    | Figma 위치/높이 |       코드 기대값 | 콘텐츠 매핑 |
| ----------------------- | --------------: | ----------------: | ----------- |
| Hero                    |        0 / 1080 |              1080 | 완료        |
| M2M Modules & Terminals |     1080 / 1111 |              1111 | 완료        |
| Applications            |      2191 / 787 |               787 | 완료        |
| Footer                  |      2978 / 843 | 공통 `SiteFooter` | 완료        |

## 디자인 값

- 공통 섹션 상하 padding 150px, heading gap 12px, 본문 시작 gap 80px
- Heading: 18/21 medium `#2962e7`; H2 48/60 bold, tracking -0.96px
- Hero: 64/82 bold, overlay `rgba(0,0,0,.5)`, 콘텐츠 top 363px
- Modules: 578px 본문 높이, 633 × 443px 이미지, 60px 열 gap, 기능 카드 30px gap, padding 36px
- Applications: 설명 gap 50px, 카드 시작 gap 80px, 3열 415px 카드, 18px gap
- 카드: radius 8px, padding 40px
- 모바일: Figma 별도 Node 없음. 900px 이하 단일 열과 콘텐츠 기반 높이로 보간(추론).
- 데모의 제품 태그 5개는 Figma Node에 대응 영역이 없어 표시하지 않음.

## 에셋 매핑

- 공용 Hero: `public/assets/global-partners/hero.jpg` (Qt와 동일 원본)
- 모듈 보드: `public/assets/license-telit/module.png`
- 적용 분야 아이콘: `application-gateway.svg`, `application-tracking.png`, `application-telematics.png`

## 실측 검수

| 항목              | 기대값 |                          실제값 | 상태      |
| ----------------- | -----: | ------------------------------: | --------- |
| 데스크톱 viewport | 1920px |     브라우저 연결 실패로 미측정 | 차단      |
| Hero 높이         | 1080px |                 CSS 선언 1080px | 코드 확인 |
| 콘텐츠 폭         | 1280px |            CSS max-width 1280px | 코드 확인 |
| 섹션 위치/간격    |  위 표 | 높이 합계 2978px, padding 150px | 코드 확인 |
| 색상·글꼴·radius  |  위 값 |                 CSS 명시값 일치 | 코드 확인 |

브라우저 런타임이 `Trusted RPC dependency must resolve within a configured trusted code path` 오류로 초기화되지 않아 동일 viewport 캡처와 computed style 실측은 수행하지 못했다. 정적 빌드 산출물과 CSS 선언값까지 확인했으며, 브라우저 연결이 복구되면 PNG 비교와 DOM 실측을 다시 수행해야 한다.

## 콘텐츠 체크리스트

- [x] Hero 제목·설명
- [x] Modules 3개 항목과 순서
- [x] Applications 3개 항목과 순서
- [x] 한국어·영어 사전 대응
- [ ] 1920px 브라우저 DOM/computed style 실측 (브라우저 연결 차단)
- [ ] Figma PNG와 구현 캡처 비교 (브라우저 연결 차단)
