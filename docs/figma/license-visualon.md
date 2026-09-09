# VisualOn Figma 구현 스펙

- Figma: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=113-11879
- File key: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node: `113:11879` (`VisualOn`)
- 기준 프레임: 1920 × 4037px, 콘텐츠 폭 1280px
- 구현 경로: `/ko/license-visualon.html`, `/en/license-visualon.html`
- 콘텐츠 원본: `demo/src/app/(site)/license-visualon/page.tsx`, `demo/src/app/(en)/en/license-visualon/page.tsx`, `demo/i18n/license-visualon.json`

## 섹션 매핑

| 섹션         | Figma 위치/높이 | 코드 기대값 | 콘텐츠 매핑 |
| ------------ | --------------: | ----------: | ----------- |
| Hero         |        0 / 1080 |        1080 | 완료        |
| Product Line |     1080 / 1441 |        1441 | 완료        |
| Applications |      2521 / 673 |         673 | 완료        |
| Footer       |      3194 / 843 | 공통 Footer | 완료        |

## 디자인 값

- Hero overlay `rgba(0,0,0,.5)`, 제목 64/82, 설명 24/34
- Product Line: 1280px 컨테이너, 상하 padding 150px, 좌측 331px, 우측 카드 열 715px
- Product card: radius 8px, padding 48px, 카드 gap 30px; 높이 327/213/213/298px
- 진행 표시: 50 × 4px 네 개, 8px gap, 첫 항목 `#2962e7`, 나머지 `#e7e7e7`
- 태그: `#f6f5f4`, 14/17 medium, 좌우 12px·상하 10px, 12px gap
- Applications: `#e7f0fc`, 3열 415 × 200px 카드, 18px gap, padding 40px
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
- [x] Product Line 4개 항목과 순서
- [x] 제품 태그 10개와 순서
- [x] Applications 3개 항목과 순서
- [x] 한국어·영어 사전 대응
- [ ] 1920px 브라우저 DOM/computed style 실측 (브라우저 연결 차단)
- [ ] Figma PNG와 구현 캡처 비교 (브라우저 연결 차단)

로컬 한국어·영어 경로는 각각 HTTP 200을 확인했다. 브라우저 자동 검수는 Browser Plugin의 trusted RPC dependency 경로 오류로 연결되지 않아, 위 표의 CSS 수치와 정적 빌드 결과까지만 검증했다.
