export const businessEmbedded = {
  metadataTitle: "Embedded · 임베디드 소프트웨어",
  metadataDescription:
    "오큐브 임베디드 — 글로벌 완성차 7개 그룹 양산에서 검증한 차량 전장·산업용 디바이스 SW를 요구 분석부터 통합 검증·양산 대응까지 개발합니다.",
  hero: {
    eyebrow: "Embedded, From Technology to Product.",
    title:
      "모빌리티부터 산업용 디바이스까지,\n혁신적인 소프트웨어로 스마트한 연결과\n제품의 차별화를 완성합니다.",
    scroll: "SCROLL",
  },
  capabilities: {
    eyebrow: "CAPABILITIES",
    title: "3대 핵심 역량",
    items: [
      {
        title: "Cyber Security",
        description: "ISO/SAE 21434, R155 표준 기반 보안 위협 분석 및 설계·구현·검증·인증",
      },
      {
        title: "Automotive",
        description: "ISO 26262 기능안전, ASPICE 프로세스 기반으로 AUTOSAR 설계·구현·검증",
      },
      {
        title: "Edge Device Connectivity",
        description: "센서 및 산업용 장비 정밀제어부터 홈-IoT까지 개발·검증·보안 기술력",
      },
    ],
  },
  whatWeDo: {
    eyebrow: "WHAT WE DO",
    title: "Embedded · Software Engineering",
    description:
      "제품 요구 분석부터 플랫폼·HMI 개발,\n기능안전 검증과 양산 대응까지\n하나의 엔지니어링 체계로 수행합니다.",
    steps: [
      {
        title: "요구 분석 · 시스템 설계",
        description:
          "기능·안전 요구와 하드웨어 제약을 설계·검증 기준으로 확정해 양산 단계의 재작업을 줄입니다.",
        alt: "임베디드 제품의 요구사항과 시스템 구조를 설계하는 과정",
        details: [
          ["요구 분리", "기능 요구와 안전 요구(HARA·ASIL)를 나눠 추적 가능한 형태로 정의"],
          ["제약 반영 설계", "메모리·전력·발열을 반영한 SW 아키텍처와 단계별 검증 계획"],
          ["표준 적용 판단", "AUTOSAR Classic/Adaptive 적용 여부를 프로젝트 특성에 맞춰 결정"],
        ],
      },
      {
        title: "보드 초기 구동 · 보드 지원 패키지(BSP) 적용",
        description:
          "타깃 보드에서 부트로더·커널·드라이버를 구동하고, 재현 가능한 보드 지원 패키지(BSP) 빌드 환경을 확보합니다.",
        alt: "로봇과 센서를 연결한 보드 지원 패키지 개발 과정",
        details: [
          ["보드 포팅", "부트로더·커널·드라이버를 타깃 보드에 올리고 주변장치 하나씩 검증"],
          [
            "재현 가능한 빌드",
            "Yocto 기반 보드 지원 패키지(BSP)로 누구나 같은 결과를 얻는 빌드 환경",
          ],
          ["초기 지표", "부팅 시간·메모리 사용량 측정으로 양산 목표 조기 설정"],
        ],
      },
      {
        title: "운영체제 · 플랫폼 구성",
        description: "실시간성·앱 생태계·업데이트 요구에 맞춰 OS와 격리·복구 구조를 구성합니다.",
        alt: "임베디드 운영체제와 플랫폼 구성 과정",
        details: [
          [
            "OS 선택",
            "실시간 영역은 QNX·RTOS, 앱 생태계가 필요한 영역은 Linux·차량용 Android(AAOS)",
          ],
          ["도메인 분리", "컨테이너·하이퍼바이저로 안전 기능과 인포테인먼트 격리"],
          ["OTA 전제", "A/B 파티션과 실패 시 자동 복구 체계"],
        ],
      },
      {
        title: "차량 화면(HMI) · 미들웨어 개발",
        description:
          "차량 화면과 센서·서비스 통신을 함께 개발해 일관된 사용자 경험과 안정적인 데이터 흐름을 구현합니다.",
        alt: "차량 화면과 미들웨어를 연결하는 개발 과정",
        details: [
          ["차량 화면(HMI)", "Qt·QML 기반 화면을 프레임 저하 최소화 기준으로 개발"],
          ["차량 네트워크", "차량 서비스 통신(SOME/IP)·제어망(CAN)·차량 이더넷 미들웨어 개발·통합"],
          ["도메인 앱", "내비게이션·미디어·공조 등 서비스 계층 구현"],
        ],
      },
      {
        title: "통합 검증 · 기능안전",
        description:
          "가상 장비 시험(HIL)·실차·정적분석으로 요구사항과 기능안전·보안을 검증하고, 회귀 결함을 조기에 발견해 재발 위험을 낮춥니다.",
        alt: "차량 소프트웨어의 보안과 기능안전을 통합 검증하는 과정",
        details: [
          ["커버리지 검증", "가상 장비 연동 시험(HIL)과 실차 테스트로 요구사항 확인"],
          ["표준 프로세스", "ISO 26262 기능안전 · ISO/SAE 21434 사이버보안(TARA)"],
          ["회귀 차단", "MISRA C 정적분석·단위·통합 테스트를 CI에 연결"],
        ],
      },
      {
        title: "최적화 · 양산 대응",
        description:
          "부팅·응답·메모리를 목표치에 맞추고 플래싱·검사·업데이트 체계를 양산 라인에 연결합니다.",
        alt: "임베디드 제품을 최적화하고 양산 라인에 적용하는 과정",
        details: [
          ["목표 스펙 최적화", "부팅 시간·응답 지연·메모리 프로파일링"],
          ["양산 라인 대응", "플래싱·검사 체계와 UDS 진단 프로토콜 지원"],
          ["규정·유지보수", "UN R156 SW 업데이트 대응과 양산 이후 체계 구축"],
        ],
      },
    ],
  },
  projects: {
    eyebrow: "BUILD CASES",
    title: "대표 프로젝트",
    description: "Automotive, Factory Automation, Home IoT 등 실제 수행한 프로젝트입니다.",
    more: "전체 구축 사례 보기",
    items: [
      {
        title: "현대차 유무선 업데이트 개발·검증",
        description: "엣지디바이스 OTA 솔루션",
        alt: "현대차 유무선 업데이트 프로젝트 그래픽",
        bullets: ["DCU · CCU", "IVI", "AMP · HUD · DSM", "Edge Device"],
      },
      {
        title: "AUTOSAR(Mobilgene) 개발",
        description: "ASPICE 프로세스 준수",
        alt: "AUTOSAR 개발 프로젝트 그래픽",
        bullets: [
          "AAOS · Linux · QNX",
          "CarPlay · AndroidAuto 개발·인증",
          "Connectivity (Telematics · BT · WiFi)",
        ],
      },
      {
        title: "Global OEM Connected Service",
        description: "CSMS / TARA 대응",
        alt: "글로벌 완성차 커넥티드 서비스 프로젝트 그래픽",
        bullets: [
          "ISO/SAE 21434 & R155",
          "CSMS · TARA 산출 및 인증",
          "Crypto · Secure Lib · HSM 개발",
        ],
      },
    ],
  },
  clients: {
    eyebrow: "PARTNERS & CLIENTS",
    title: "파트너 & 고객사",
    ariaLabel: "Embedded 파트너 및 고객사",
  },
  backToTop: "맨 위로",
} as const;
