# Business AX Figma 구현 스펙

## 기준 시안

- Figma: `https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=108-359`
- File key: `TrGTCJ4x9RT8mMaxQaY2G5`
- Node ID: `108:359`
- 대표 프로젝트 카드 에셋 Node ID: `108:580`
- 데스크톱 프레임: `1920 × 9725px`
- 구현 경로: `/ko/business-ax`, `/en/business-ax`
- 측정 근거: Figma 전체 Node PNG와 하위 섹션 PNG. PNG가 축소된 경우 원본 프레임 비율로 환산한다.

## 섹션 구조

| 섹션          |      Y |   높이 | 배경                    |
| ------------- | -----: | -----: | ----------------------- |
| Hero          |      0 | 1080px | 이미지 + 어두운 overlay |
| What We Do    | 1080px | 4668px | `#f8f9fc`               |
| Applications  | 5748px | 1101px | `#f5f6f9`               |
| 대표 프로젝트 | 6849px | 1296px | `#2962e7`               |
| Partners      | 8145px |  737px | `#f8f9fc`               |
| Footer        | 8882px |  843px | dark                    |

## Applications 카드

- Applications frame `108:488`의 Figma fill은 RGB `245, 246, 249` (`#f5f6f9`)이다.

| 항목         |               시안 값 |
| ------------ | --------------------: |
| 전체 grid    |                1280px |
| 열           | 430px / 407px / 407px |
| 행           |         264px / 264px |
| gap          |                  18px |
| 카드 padding |                  40px |
| 아이콘       |             36 × 36px |
| 제목         |            24px / 700 |
| 본문         |           16px / 24px |

## 대표 프로젝트 카드

| 항목                 |             시안 기대값 |                  구현 실제값 | 판정 |
| -------------------- | ----------------------: | ---------------------------: | ---- |
| 섹션 최소 높이       |                  1296px |                       1296px | 통과 |
| grid 폭              |                  1280px |                       1280px | 통과 |
| grid 상단 여백       |                   120px |                        120px | 통과 |
| 카드 폭              |                약 407px |              406.66–406.68px | 통과 |
| 카드 높이            |                   512px |                        512px | 통과 |
| 카드 간 gap          |                    30px |                         30px | 통과 |
| 가운데 카드 Y offset |                    50px |                         50px | 통과 |
| 카드 padding         | 상·좌·우 24px / 하 36px |             `24px 24px 36px` | 통과 |
| 이미지               |             359 × 200px |               358.66 × 200px | 통과 |
| 이미지 radius        |                     6px |                          6px | 통과 |
| 첫 번째 이미지 방향  |     원본 대비 180° 회전 | `matrix(-1, 0, 0, -1, 0, 0)` | 통과 |
| 제목                 |              23px / 700 |                   23px / 700 | 통과 |
| 본문                 |           16px / 24.8px |                16px / 24.8px | 통과 |
| 목록 gap             |                    12px |                         12px | 통과 |
| 체크 아이콘          |               20 × 20px |                    20 × 20px | 통과 |
| 본문-목록 구분선     |                    없음 |                        `0px` | 통과 |

### 대표 프로젝트 에셋

- `project-case-01.png`: 제지 공정 AI·OT 자율운영 (`108:589`, 원본 `1448 × 1086px`)
- `project-case-02.png`: Factory Insight AI (`108:625`, 원본 `1448 × 1086px`)
- `project-case-03.png`: AI Smart Optimizer (`108:660`, 원본 `1448 × 1086px`)
- `check.svg`: 프로젝트 목록 체크 아이콘
- 첫 번째 이미지의 Figma 배치는 원본 파일을 수평 반전한 상태다.
- 2026-09-02: `108:580`에서 추출한 카드 이미지 3개를 원본 에셋으로 다시 교체하고,
  첫 번째 이미지의 수평 방향을 시안과 일치시켰다.
- 2026-09-01: `108:580`에서 추출한 원본 이미지로 카드 3개를 교체하고 전용 에셋으로 분리했다.
- 참조가 사라진 기존 `case-02.png`는 삭제했다.

## 반응형

- 별도 모바일 Figma Node가 없으므로 모바일 카드 1열 배치와 간격은 데스크톱 구조를 유지해 추론한다.
- `900px` 이하에서는 가운데 카드 offset을 제거하고 카드 높이를 콘텐츠에 맞춘다.

## 최종 검수 체크리스트

- [x] 동일 viewport로 한국어 화면 캡처
- [x] 동일 viewport로 영어 화면 캡처 및 레이아웃 측정
- [x] 원본 PNG와 섹션 위치·높이 비교
- [x] 대표 프로젝트 실제 DOM 치수 기록 및 허용 오차 확인
- [x] 타이포그래피·줄바꿈·이미지 crop 비교
- [x] 데스크톱과 모바일 overflow 확인
- [x] `npm run check` 통과

### 검수 기록

- 한국어 비교 캡처: `C:\Users\ocube\AppData\Local\Temp\business-ax-projects-final.png`
- 영어 비교 캡처: `C:\Users\ocube\AppData\Local\Temp\business-ax-en-full-actual.png`
- Figma 비교 PNG: `C:\Users\ocube\AppData\Local\Temp\ocube-ax-projects.png`
- 영문 카드: 세 카드 모두 `clientHeight = scrollHeight = 512px`로 내부 overflow 없음.
- 모바일 390px: 문서 `clientWidth = scrollWidth = 375px`로 가로 overflow 없음.
- Figma API rate limit으로 이번 재검수에서는 기존에 추출한 Node PNG를 기준으로 사용했다.

## 시각 QA

- 2026-08-26: Applications 배경이 공통 페이지 배경 `#f8f9fc`를 상속하던 차이를 확인했다.
- Figma REST에서 frame `108:488`의 실제 fill `#f5f6f9`를 재확인해 해당 섹션에만 적용했다.

### 2026-09-01 카드 이미지 교체 검수

- [x] Figma 원본과 카드 렌더 에셋의 SHA-256 일치 확인
- [x] Business AX 전용 WebP 3개와 콘텐츠 해시 생성 확인
- [x] `axMedia.projects`가 전용 해시 에셋으로 해석되는 경로 확인
- [ ] 동일 viewport 브라우저 캡처 비교 — Windows 샌드박스 초기화 오류로 브라우저 런타임이
      시작되지 않아 미확인

마지막 갱신: 2026-09-01
