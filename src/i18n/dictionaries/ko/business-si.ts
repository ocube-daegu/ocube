export const businessSi = {
  metadataTitle: "SI · 시스템 통합",
  metadataDescription:
    "오큐브 SI — 복잡한 B2B·B2G 업무를 분석하고 설계·개발·통합 검증·이행·운영까지 안정적인 시스템으로 구현합니다.",
  hero: {
    eyebrow: "SI, From Business to Systems.",
    title:
      "고객의 요구를 안정적인 시스템으로 구현하고 연결하여,\n더 효율적인 비즈니스 환경을 만듭니다.",
    scroll: "SCROLL",
  },
  whatWeDo: {
    eyebrow: "WHAT WE DO",
    title: "SI · System Integration",
    description:
      "흩어진 업무와 데이터를 하나의 시스템으로 묶습니다.\n요구 정리부터 오픈과 운영까지 여섯 단계로 진행합니다.",
    steps: [
      {
        title: "요구 정의 · 업무 분석",
        description:
          "현업의 업무 흐름과 병목을 먼저 확인해 기능·성능·보안 요구를 측정 가능한 기준으로 정리합니다.",
        alt: "업무 요구사항과 시스템 범위를 정의하는 과정",
        details: [
          ["현재 업무 분석", "현업 인터뷰로 업무 흐름·병목·예외 상황 문서화"],
          ["측정 가능한 요구", "기능 요구와 비기능 요구(성능·보안·가용성)를 기준으로 정의"],
          ["일정·리스크", "WBS와 마일스톤으로 투명하게 관리"],
        ],
      },
      {
        title: "아키텍처 · UX 설계",
        description:
          "예상 트래픽과 데이터 규모에 맞는 확장 구조를 정하고, 실제 사용할 화면 흐름을 개발 전에 검증합니다.",
        alt: "시스템 아키텍처와 사용자 화면 흐름을 설계하는 과정",
        details: [
          ["구조 판단", "트래픽·데이터 규모에 맞춰 단일 구조와 마이크로서비스(MSA) 중 선택"],
          ["사전 검증", "정보 구조(IA)·와이어프레임·프로토타입으로 화면 흐름을 개발 전에 확인"],
          ["접근성·반응형", "웹 접근성 지침(KWCAG)과 반응형 화면을 설계 단계부터 반영"],
        ],
      },
      {
        title: "데이터 · 시스템 설계",
        description:
          "데이터 구조와 API, 이행·백업·재해복구 기준을 함께 정해 시스템 간 정합성과 복구 가능성을 확보합니다.",
        alt: "데이터 구조와 시스템 간 연동을 설계하는 과정",
        details: [
          ["데이터 표준", "ERD·데이터 사전 표준화와 기존 데이터 이행 전략"],
          ["인터페이스 확정", "기존·외부 시스템의 연동 방식을 API 명세로 정리"],
          ["가용성 설계", "백업·이중화·재해복구(DR)를 아키텍처에 포함"],
        ],
      },
      {
        title: "개발 · 통합",
        description:
          "코드 리뷰·자동 테스트·CI/CD로 품질을 관리하고, 개발 주기마다 작동하는 결과물로 진행 상황을 확인합니다.",
        alt: "시스템을 개발하고 여러 서비스를 통합하는 과정",
        details: [
          ["품질 내재화", "코딩 표준·코드 리뷰·정적분석을 지속적 통합(CI)에 적용"],
          ["테스트 자동화", "단위·통합 테스트로 회귀 결함 조기 발견"],
          ["개발 주기별 시연", "작동하는 결과물을 보며 현업과 방향 조율"],
        ],
      },
      {
        title: "품질 · 보안 검증",
        description: "성능·보안·사용자 수용 기준을 실제 시나리오로 검증해 오픈 조건을 확정합니다.",
        alt: "시스템의 품질과 보안을 검증하는 과정",
        details: [
          ["성능 실증", "시나리오·부하 테스트로 응답시간·동시접속 목표 확인"],
          ["보안 점검", "OWASP Top 10 기준 취약점 진단과 조치"],
          ["오픈 조건", "사용자 수용 테스트(UAT)로 현업 승인 확보"],
        ],
      },
      {
        title: "이행 · 운영 · 서비스 수준 관리",
        description:
          "이행 리허설과 되돌리기 계획으로 서비스 오픈 위험을 낮추고, 모니터링·서비스 수준 기준(SLA)·개선 과제로 운영 품질을 관리합니다.",
        alt: "시스템을 이행하고 서비스 수준을 관리하는 과정",
        details: [
          ["중단 최소화", "데이터 이행 리허설과 되돌리기 계획으로 서비스 중단 위험 최소화"],
          ["운영 체계", "모니터링·알림과 서비스 수준 기준(SLA) 기반 장애 대응 절차"],
          ["지속 고도화", "운영 데이터로 개선 과제를 정하고 우선순위에 따라 반영"],
        ],
      },
    ],
  },
  applications: {
    eyebrow: "APPLICATIONS",
    title: "적용 분야",
    description:
      "금융부터 기업·공공·에너지·스마트홈·모빌리티까지, 업무와 서비스를 안정적인 시스템으로 구현합니다.",
    items: [
      {
        title: "Financial Services",
        description:
          "모바일 금융과 결제·인증·그룹 업무를 연결하여 안정적인 금융 서비스와 운영 시스템 구축",
        icon: "financial",
      },
      {
        title: "Enterprise Systems",
        description:
          "ERP·CRM 등 사내 시스템과 업무 데이터를 연결하여 기업 포털과 업무·협업 시스템 구축",
        icon: "enterprise",
      },
      {
        title: "Public Services",
        description:
          "공공 업무와 시민 서비스를 디지털로 전환하고 접근성·보안 기준을 갖춘 행정 시스템 구축",
        icon: "public",
      },
      {
        title: "Energy & Charging",
        description:
          "충전기·회원·결제·정산·관제 기능을 통합하여 전기차 충전 및 에너지 운영 플랫폼 구축",
        icon: "enterprise",
      },
      {
        title: "Smart Home & Display",
        description:
          "가전·IoT와 webOS 기반 디스플레이를 연결하여 스마트홈 및 기업용 디스플레이 서비스 구축",
        icon: "smartHome",
      },
      {
        title: "Mobility Platforms",
        description:
          "차량·교통·위치 데이터를 서비스와 연결하여 모빌리티 관제 및 사용자 서비스 플랫폼 구축",
        icon: "financial",
      },
    ],
  },
  projects: {
    eyebrow: "BUILD CASES",
    title: "대표 프로젝트",
    description:
      "업무를 어떤 시스템으로 구현하고 어디까지 운영했는지 대표 프로젝트로 확인할 수 있습니다.",
    more: "전체 구축 사례 보기",
    items: [
      {
        title: "통합 금융 SI · 그룹 소통앱",
        description: "계열 금융 앱·모바일 서비스 구축과 고도화 —\n다년간 운영·확장",
        alt: "통합 금융 시스템 프로젝트 그래픽",
        bullets: ["HCE 선불카드", "그룹 소통앱", "홈페이지 고도화"],
      },
      {
        title: "ThinQ 홈 AIoT · webOS\n· 기업용 클라우드",
        description: "홈 AIoT 커넥티드 서비스·webOS 앱·기업용\n클라우드 설계·구축",
        alt: "ThinQ와 webOS 기업용 클라우드 프로젝트 그래픽",
        bullets: ["ThinQ 앱", "webOS 앱", "Pro:Centric · SuperSign"],
      },
      {
        title: "EV 충전 플랫폼 구축",
        description: "충전기 연동·관제·과금 시스템을 기획부터 구축까지 일괄 수행",
        alt: "전기차 충전 플랫폼 구축 프로젝트 그래픽",
        bullets: ["충전기 연동", "관제 · 과금", "EVCP 제품화"],
      },
    ],
  },
  clients: {
    eyebrow: "PARTNERS & CLIENTS",
    title: "파트너 & 고객사",
    ariaLabel: "SI 파트너 및 고객사",
  },
  backToTop: "맨 위로",
} as const;
