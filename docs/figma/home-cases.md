# Main 구축사례 Figma QA

## 기준

- 전체 시안: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=319-331
- 카드 프레임: https://www.figma.com/design/TrGTCJ4x9RT8mMaxQaY2G5/홈페이지?node-id=319-570
- file key: `TrGTCJ4x9RT8mMaxQaY2G5`
- 전체 node: `319:331` (`1920 × 1287px`)
- 카드 node: `319:570` (`3390 × 609px`)
- 구현 경로: `/ko/index`, `/en/index`

## 에셋 매핑

| 순서 | 카드               | Figma 이미지             | 구현 에셋                        |
| ---- | ------------------ | ------------------------ | -------------------------------- |
| 1    | AI Smart Optimizer | Rectangle 5 (`319:573`)  | `case-smart-optimizer.webp`      |
| 2    | 제지 공정 AI-OT    | Rectangle 5 (`319:608`)  | `case-paper-ai-ot.webp`          |
| 3    | EV 충전 플랫폼     | Rectangle 6 (`338:1055`) | `case-ev-platform.webp`          |
| 4    | 차량 IVI           | Rectangle 5 (`319:678`)  | `case-carplay-android-auto.webp` |
| 5    | 통합 금융 SI       | Rectangle 5 (`337:979`)  | `case-finance-si.webp`           |
| 6    | ThinQ 홈           | Rectangle 6 (`338:1053`) | `case-thinq-cloud.webp`          |

## Figma 일치 값

- 배경: Figma 원본 일체형 파란색 줄무늬 배경 이미지(`/assets/home-use-case-bg.png`), `center top / cover no-repeat`
- 카드 트랙: `x 320px`, `y 339px`, 카드 폭 `540px`, 간격 `30px`
- 카드 1–4: `609px`; 카드 5–6: `585px`, 세로 중앙 정렬
- 카드 padding: 상단·좌우 `30px`, 하단 `50px`
- 이미지: `480 × 260px`, radius `8px`, `object-fit: cover`
- 이미지→제목 `30px`, 제목→설명 `18px`, 설명→목록 `48px`
- 제목·설명·목록: `#222222`
- 강조색: blue `#2861e6`, purple `#844dfd`, green `#05b104`, 나머지 `#222222`
- 데스크톱은 첨부 레퍼런스처럼 제목 → 설명 → 카드 → 전체보기 CTA 순서와 여백을 유지
- 1101px 이하의 기존 모바일·태블릿 카드 흐름은 유지
- 동작: opening이 viewport에 약 10% 진입하면 1회 자동 펼침하고, 펼침 후 marquee 시작

## 검수

- [x] Figma 전체 node와 카드 하위 node 재조회
- [x] 1920×1287에서 카드 위치·크기·간격 실측
- [x] 카드 내부 간격·색상·radius 실측
- [x] 페이지 가로 overflow 없음
- [x] 한국어·영어 이미지 순서 확인
- [x] 모바일 이미지 overflow와 가로 스크롤 확인
