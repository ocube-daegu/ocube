# OCUBE 서브페이지 콘텐츠·기능 인벤토리

최종 업데이트: 2026-08-14

## 목적과 범위

`demo/baseline`의 한국어·영어 서브페이지 22쌍과 `demo/src/app` 구현을 기준으로, 개편 시 유지해야 할 콘텐츠와 페이지별 고유 기능을 정리한다. `demo/`는 참고 자료로만 조사했으며 수정하지 않았다.

- 대상: 회사·고객 접점 6개, Business 3개, Solution 7개, Global Partner 6개
- 언어: 모든 페이지에 한국어·영어 파일이 1:1로 존재
- 제외: 메인 페이지, 공통 Header·Footer의 세부 구현, 신규 디자인 결정
- 활용: `P2-02` 디자인 방향 수립, `P2-03` 회사 소개 시범 구현, 이후 페이지별 누락 검수

## 전체 공통 기반

대부분의 페이지는 locale 전환이 가능한 Header, 현재 메뉴 표시, Footer, 스크롤 reveal, 진행 표시와 맨 위로 이동 버튼을 공유한다. 개편 구현에서는 아래 항목을 공통 기반 후보로 보되, 실제 재사용 컴포넌트 추출은 시범 페이지에서 반복이 확인된 뒤 진행한다.

- 서브페이지 Hero: 카테고리·제목·설명·배경 미디어
- 섹션 제목: eyebrow, 제목, 설명 조합
- 카드: 기능, 적용 분야, 구축 사례, 파트너 제품
- CTA: 문의 또는 관련 페이지 이동
- 미디어: 반응형 이미지, 동영상 poster, 지연 로딩
- 모션: viewport reveal, 스크롤 진행률, `prefers-reduced-motion` 대응
- 표: 작은 화면에서 가로 스크롤과 스크롤 가능 안내
- 한·영 콘텐츠: 같은 정보 구조를 유지하되 언어별 자연스러운 줄바꿈 허용

## P3. 회사 및 고객 접점 6개

| 경로                   | 핵심 콘텐츠                                                                           | 주요 미디어                                                  | 고유 기능·구현 유의점                                                                                               |
| ---------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| `/[locale]/about`      | CEO 인사말·서명, Vision·Mission·Slogan, 핵심 가치 Challenge·Passion·Customer, CI 안내 | 회사 wire face, brain cube, autonomous 이미지, CI 이미지 2종 | 전체 화면 회사 Hero와 orbit 장식, 3개 Vision sticky 패널, 점프 내비게이션과 현재 패널 동기화, Hero 문구 스크롤 이동 |
| `/[locale]/company`    | 설립부터 현재까지 연도별 회사 연혁과 주요 이정표                                      | 연혁 데이터 중심                                             | 연도 그룹형 타임라인과 순차 reveal. 날짜·항목이 늘어나도 구조가 깨지지 않아야 함                                    |
| `/[locale]/references` | 제조·에너지·모빌리티·공공·금융·홈·엔터프라이즈 구축 실적, 고객·파트너 로고            | 사례 이미지와 기업 로고                                      | 카테고리 필터, 필터 결과 없음 상태, 선택 상태와 카드 목록 동기화                                                    |
| `/[locale]/location`   | 서울·안양·대구 오피스의 주소, 연락처, 교통·위치 정보                                  | Google Maps 3개                                              | 외부 지도 iframe 지연 로딩, 지도 외부 열기, 외부 서비스 미로드 시에도 주소 정보 유지                                |
| `/[locale]/contact`    | 문의 유형, 이름·회사, 이메일, 문의 내용, 개인정보 동의, 직접 문의 연락처              | 연락처 아이콘 중심                                           | 현재 데모는 서버 저장 없이 `mailto` 작성, 필수값 검증, 이메일·전화 복사와 toast. 실제 전송 방식은 구현 전 결정 필요 |
| `/[locale]/privacy`    | 수집 항목, 이용 목적, 보유·파기, 제3자·외부 서비스, 이용자 권리, 문의처, 시행일       | 없음                                                         | 정적 법률 문서, 긴 본문의 목차·가독성·업데이트 일자 관리                                                            |

## P4. Business 3개

세 페이지는 `What We Do` 6단계, 적용 분야, 대표 프로젝트, CTA를 공통 골격으로 사용한다. 왼쪽 고정 진행 표시와 현재 단계가 스크롤에 맞춰 동기화되는 동작이 핵심이다.

| 경로                          | 핵심 콘텐츠                                                                                                                                             | 주요 미디어                                                                 | 고유 기능·구현 유의점                                                           |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `/[locale]/business-ax`       | 기회·데이터 진단부터 지속 학습까지 6단계, Manufacturing·Enterprise·Mobility·Energy·Public 적용 분야, Factory Insight AI·Smart Optimizer·제지 AI-OT 사례 | AX Hero, 단계 이미지, DGB·Doosan·LG·LS·SK 등 고객 로고                      | 6단계 pinned progress, 단계별 이미지·문구 전환, 고객 로고 스트립                |
| `/[locale]/business-embedded` | 요구사항·시스템 설계부터 최적화·양산까지 6단계, 보안·Automotive·Edge 역량, 5개 적용 분야, 현대 OTA·AUTOSAR·글로벌 OEM 사례                              | Embedded Hero, 단계 이미지, GM·현대·기아·Nissan·Renault·Tata·Toyota·VW 로고 | 6단계 pinned progress, 글로벌 OEM 로고 스트립, 긴 기술 용어의 한·영 반응형 처리 |
| `/[locale]/business-si`       | 요구 분석부터 전환·운영까지 6단계, 금융·기업·공공·에너지·스마트홈·모빌리티 적용 분야, 금융 SI·ThinQ/webOS·EV 충전 사례                                  | SI Hero, 단계 이미지, 고객 로고                                             | 6단계 pinned progress, 서비스 분야와 사례 카드 연결, 운영·SLA 정보 위계 유지    |

## P5. Solution 7개

Solution 페이지는 어두운 Hero의 소개 문구가 밝은 본문 영역으로 이동하는 스크롤 연출, 내부 섹션 이동, 기능·적용 분야 카드와 CTA를 공유한다. 동영상은 viewport 안에서만 재생하고, 스크린샷 확대가 필요한 페이지는 공통 lightbox 후보로 분류한다.

| 경로                          | 핵심 콘텐츠                                                                                                                          | 주요 미디어                        | 고유 기능·구현 유의점                                                                            |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| `/[locale]/solution-cubeon`   | 데이터 통합·온톨로지·Agent·Model Hub·Workflow·보안 운영 6개 코어, 8개 공통 모듈, 산업 팩, 단계별 자동화, Edge·On-Premise·Hybrid 배포 | Cubeon·QData·AgentQ 화면 다수      | Hero 문구 이동, 8개 prototype 이미지 lightbox, 긴 기능 목록과 내부 앵커                          |
| `/[locale]/solution-dataq`    | 파이프라인, 비정형 처리, 시맨틱 지식, Data·Model Ops, 데이터 구축 절차, 표준·태그, 적합 대상                                         | QData overview와 기능 화면         | Hero 문구 이동, 데이터 아키텍처 시각화, 구축 단계·연결 관계를 작은 화면에서도 이해 가능하게 유지 |
| `/[locale]/solution-factoryq` | 통합, 열에너지, 건전성·RUL, 품질·공급망, 영상 안전, MLOps·자율 운영, 진단·공정·모니터링·KPI                                          | FactoryQ 대형 화면 이미지          | Hero 문구 이동, 비교표 가로 스크롤, 대형 제품 화면의 반응형 표시                                 |
| `/[locale]/solution-agentq`   | RAG 지식, 보고서, 회의록, 문서 검토, 자연어 분석, 보안형 local LLM, 입력부터 승인·내보내기까지 프로세스, 3개 운용 모드와 사례        | AgentQ 화면, `agentq.mp4`와 poster | Hero 문구 이동, viewport 진입 시 동영상 재생·이탈 시 정지, 프로세스 타임라인                     |
| `/[locale]/solution-qdrive`   | 모빌리티·Fleet 운영 6개 기능, 데이터 연결, 도입 효과, 적합 대상                                                                      | QDrive 화면, `qdrive.mp4`와 poster | Hero 문구 이동, viewport 동영상 제어, 비교표 가로 스크롤, 효과 지표 카드                         |
| `/[locale]/solution-evcp`     | 충전 통합 관제·대시보드·예측·이벤트·지도, MSA와 회원·OCPP·결제·로밍 서비스, 구축 경험과 적용 분야                                    | EVCP dashboard와 아키텍처 이미지   | Hero 문구 이동, 수치 count-up, 복잡한 MSA 구조의 정보 위계와 작은 화면 대응                      |
| `/[locale]/solution-traffic`  | 실시간 교통·포트홀 감지, TMS, 지표, 서비스와 모듈, 적용 분야                                                                         | QVision·포트홀·TMS 이미지          | Hero 문구 이동, 번호형 서비스 흐름과 성능 지표, 이미지 기반 분석 결과의 대체 설명 필요           |

## P6. Global Partner 6개

파트너 페이지는 브랜드 소개, 제품·기능, 적용 분야, OCUBE 지원 범위와 CTA를 공통 골격으로 사용한다. 파트너 상표·제품명과 기술 용어는 번역 과정에서 임의 변경하지 않는다.

| 경로                         | 핵심 콘텐츠                                                                                                            | 주요 미디어                        | 고유 기능·구현 유의점                                            |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------- | ---------------------------------------------------------------- |
| `/[locale]/license-qt`       | Qt Framework 기본·확장 모듈, Qt Creator와 빌드·테스트·디버깅, 라이선스·컨설팅, 포팅·HVAC·Chiller HMI·Audio Matrix 사례 | Qt, Qt Creator 이미지              | 제품군과 OCUBE 수행 사례를 구분하고 라이선스 문의 CTA 연결       |
| `/[locale]/license-telit`    | 산업용 IoT 셀룰러 모듈, 통신·위치 통합, 환경 규제·인증, Gateway·Asset Tracking·Telematics 적용                         | Telit 이미지                       | 규격·인증 정보의 정확한 표기와 외부 제품 정보 갱신 가능성 고려   |
| `/[locale]/license-toradex`  | SoM과 Carrier Board, 확장성·수명주기·하드웨어·개발 환경·엔지니어링 지원                                                | Toradex 로고, SoM, 장점 아이콘 4종 | SoM 구성 관계 설명, 기술 사양 카드의 길이 변화 대응              |
| `/[locale]/license-visualon` | Multimedia Playback SDK, OTT Player, Streaming, Browser Monitoring, Automotive codec·parser와 적용 분야                | VisualOn, ExoPlay, IVI 이미지      | 제품별 미디어 기능 비교와 Automotive·OTT 적용 분야 연결          |
| `/[locale]/license-tuxera`   | Reliance Nitro, FlashFX Tera, NTFS for Mac, Fusion SMB, 기업용 Storage·Recovery, 산업별 적용                           | Tuxera portfolio 이미지            | 여러 제품군의 계층과 Safety-critical 적용 정보를 명확히 분리     |
| `/[locale]/license-protopie` | No-code interaction prototyping, multi-device, sensor, reusable component, 모바일·자동차 HMI·IoT·Kiosk 적용            | ProtoPie 이미지                    | 인터랙션 제품의 활용 흐름을 정적 설명만으로도 이해 가능하게 구성 |

## 구현 우선순위와 위험 요소

1. `about`으로 Hero, 섹션 제목, 카드, CTA와 반응형 규칙을 검증한다.
2. `business-*`에서 6단계 pinned progress를 하나의 패턴으로 검증한다.
3. `solution-*`에서 문구 이동, 동영상, lightbox, 표와 count-up을 필요할 때만 조합한다.
4. `references`, `contact`, `location`은 필터·메일·clipboard·외부 지도처럼 별도 상태나 외부 의존성이 있어 독립 검수가 필요하다.
5. Partner 페이지는 공통 골격 비중이 높지만 상표, 기술 사양과 외부 제품 정보의 정확성을 별도로 확인한다.

다음 단계인 `P2-02`에서는 이 목록을 바탕으로 서브페이지의 공통 grid, 최대 너비, 타이포그래피, Hero 높이, 섹션 간격, 카드 규격, 이미지 비율, 모션 강도와 모바일 배치 규칙을 확정한다.
