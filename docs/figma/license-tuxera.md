# Tuxera Figma 구현 스펙

- Figma: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=113-12037
- File key: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node: `113:12037` (`Tuxera`)
- 기준 프레임: 1920 × 3931px, 콘텐츠 폭 1280px
- 구현 경로: `/ko/license-tuxera.html`, `/en/license-tuxera.html`
- 콘텐츠 원본: `demo/src/app/(site)/license-tuxera/page.tsx`, `demo/src/app/(en)/en/license-tuxera/page.tsx`, `demo/i18n/license-tuxera.json`

## 섹션 매핑

| 섹션                 | Figma 위치/높이 | 코드 기대값 | 콘텐츠 매핑 |
| -------------------- | --------------: | ----------: | ----------- |
| Hero                 |        0 / 1080 |        1080 | 완료        |
| Tuxera Main Products |     1080 / 1330 |        1330 | 완료        |
| Applications         |      2410 / 678 |         678 | 완료        |
| Footer               |      3088 / 843 | 공통 Footer | 완료        |

## 디자인 값

- Hero overlay `rgba(0,0,0,.5)`, 제목 64/82, 설명 24/34
- Products: 흰색 배경, 1280px 컨테이너, 상하 padding 150px, 좌측 331px, 우측 715px
- Product card: `#f5f6f9`, radius 8px, padding 36px, 세로 gap 30px, 제목 30px, 설명 18/28
- 진행 표시: 50 × 4px 다섯 개, 8px gap, 첫 항목 `#2962e7`, 나머지 `#e7e7e7`
- Applications: `#f5f6f9`, 3열 415 × 200px 카드, 18px gap, padding 40px
- 모바일: 별도 Figma Node 없음. 1100px 이하 세로 배치, 760px 이하 단일 열(추론).

## 실측 검수

| 항목              | 기대값 |               실제값 | 상태      |
| ----------------- | -----: | -------------------: | --------- |
| 데스크톱 viewport | 1920px |               미측정 | 연결 차단 |
| 콘텐츠 폭         | 1280px | CSS max-width 1280px | 코드 확인 |
| 섹션 높이         |  위 표 |           CSS 명시값 | 코드 확인 |
| 카드·gap·radius   |  위 값 |           CSS 명시값 | 코드 확인 |

## 콘텐츠 체크리스트

- [x] Hero 제목·설명
- [x] 주요 제품 5개 항목과 순서
- [x] Applications 3개 항목과 순서
- [x] 한국어·영어 사전 대응
- [ ] 1920px 브라우저 DOM/computed style 실측 (브라우저 연결 차단)
- [ ] Figma PNG와 구현 캡처 비교 (브라우저 연결 차단)

로컬 한국어·영어 경로는 각각 HTTP 200을 확인했다. 브라우저 자동 검수는 Browser Plugin의 trusted RPC dependency 경로 오류로 연결되지 않아, 위 표의 CSS 수치와 정적 빌드 결과까지만 검증했다.
