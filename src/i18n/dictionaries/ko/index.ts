import { businessAx } from "./business-ax";
import { businessEmbedded } from "./business-embedded";
import { businessSi } from "./business-si";
import { solutionCubeon } from "./solution-cubeon";
import { solutionFactoryq } from "./solution-factoryq";
import { solutionAgentq } from "./solution-agentq";
import { solutionQdata } from "./solution-qdata";
import { solutionQdrive } from "./solution-qdrive";
import { solutionEvcp } from "./solution-evcp";
import { solutionQvision } from "./solution-qvision";
import { licenseQt } from "./license-qt";
import { licenseTelit } from "./license-telit";
import { licenseToradex } from "./license-toradex";
import { licenseVisualon } from "./license-visualon";
import { licenseTuxera } from "./license-tuxera";
import { licenseProtopie } from "./license-protopie";
import { about } from "./about";
import { history } from "./history";
import { references } from "./references";
import { location } from "./location";
import { privacy } from "./privacy";
import { contact } from "./contact";
import { footerCallouts } from "./footer-callouts";

export const ko = {
  metadata: {
    title: "오큐브(주) — 산업 AI 솔루션 기업",
    template: "%s | 오큐브(주)",
    description:
      "임베디드·SI 기술력 위에 산업 AI 플랫폼을 더해 제조·모빌리티·에너지의 과제를 해결합니다.",
    organizationName: "오큐브(주)",
    organizationLegalName: "오큐브 주식회사",
    organizationAlternateName: "OCUBE",
    keywords: [
      "오큐브",
      "OCUBE",
      "산업 AI",
      "산업용 소프트웨어",
      "임베디드 소프트웨어",
      "시스템 통합",
      "Qt",
      "QFactory",
      "AgentQ",
      "QData",
    ],
  },
  common: {
    skipToContent: "본문으로 바로가기",
    homeLabel: "오큐브 홈",
    mainNavigation: "주 메뉴",
    mobileNavigation: "모바일 메뉴",
    openMenu: "메뉴 열기",
    closeMenu: "메뉴 닫기",
    contact: "문의하기",
    previousSlide: "이전 슬라이드",
    nextSlide: "다음 슬라이드",
    pauseSlides: "자동 전환 일시정지",
    playSlides: "자동 전환 재생",
  },
  navigation: [
    {
      label: "Business",
      links: [
        {
          label: "AX",
          href: "/business-ax.html",
          description: "데이터·AI로 업무와 운영 방식 개선",
        },
        {
          label: "Embedded",
          href: "/business-embedded.html",
          description: "차량·산업 장비용 소프트웨어",
        },
        { label: "SI", href: "/business-si.html", description: "기업·공공 업무 시스템 구축·운영" },
      ],
    },
    {
      label: "Solution",
      links: [
        {
          label: "Cubeon",
          href: "/solution-cubeon.html",
          description: "AI 판단을 승인과 실행으로 연결",
        },
        {
          label: "QData",
          href: "/solution-dataq.html",
          description: "AI가 쓸 수 있는 데이터 구축",
        },
        {
          label: "QFactory",
          href: "/solution-factoryq.html",
          description: "공장 데이터 분석·예측·최적화",
        },
        {
          label: "AgentQ",
          href: "/solution-agentq.html",
          description: "사내 데이터 조회·업무 자동화",
        },
        {
          label: "QDrive",
          href: "/solution-qdrive.html",
          description: "AI 기반 모빌리티 운영 최적화",
        },
        {
          label: "EVCP",
          href: "/solution-evcp.html",
          description: "AI 기반 충전 운영·수요 최적화",
        },
        {
          label: "QVision",
          href: "/solution-traffic.html",
          description: "AI 기반 교통·안전 영상 분석",
        },
      ],
    },
    {
      label: "Global Partners",
      links: [
        { label: "Qt", href: "/license-qt.html", description: "여러 기기에서 쓰는 앱·화면 개발" },
        {
          label: "Telit Cinterion",
          href: "/license-telit.html",
          description: "산업·차량용 이동통신 모듈",
        },
        { label: "Toradex", href: "/license-toradex.html", description: "산업용 컴퓨터 모듈·보드" },
        {
          label: "VisualOn",
          href: "/license-visualon.html",
          description: "동영상 재생 소프트웨어",
        },
        { label: "Tuxera", href: "/license-tuxera.html", description: "안정적인 파일 저장·복구" },
        {
          label: "ProtoPie",
          href: "/license-protopie.html",
          description: "코딩 없는 UI·UX 시제품 제작",
        },
      ],
    },
    {
      label: "Company",
      links: [
        {
          label: "About Ocube",
          href: "/about.html",
          description: "회사 소개·비전·기업 아이덴티티",
        },
        { label: "History", href: "/company.html", description: "설립 이후 주요 연혁" },
        { label: "Use Cases", href: "/references.html", description: "산업별 주요 구축 사례" },
        { label: "Locations", href: "/location.html", description: "서울·안양·대구 사업장" },
      ],
    },
  ],
  home: {
    metadataTitle: "오큐브(주) | 산업 AI·AX 솔루션 전문기업",
    metadataDescription:
      "오큐브(주)는 임베디드·SI 기술력과 산업 AI 플랫폼으로 기업의 데이터·업무·산업 현장을 연결하고 실제 비즈니스의 변화를 만듭니다.",
    heroLabel: "오큐브 핵심 사업",
    heroTabsLabel: "히어로 배너 선택",
    slides: [
      {
        key: "AX",
        support: "AX, From Intelligence to Action.",
        title:
          "산업과 비즈니스 곳곳에 흩어진 데이터를,\nAI가 이해하고 판단하는 지능으로 전환합니다.",
      },
      {
        key: "EMBEDDED",
        support: "Embedded, Built for Reliability.",
        title:
          "모빌리티와 산업용 디바이스의 경계를 넘어\n설계·개발 검증·보안의 통합 임베디드 솔루션의\n기준을 제공합니다.",
      },
      {
        key: "SI",
        support: "SI, Engineered for Reliability.",
        title:
          "복잡한 B2B·B2G 업무를\n안정적인 시스템으로 연결하고,\n구축 이후 운영까지 책임집니다.",
      },
      {
        key: "GLOBAL TECH",
        support: "Global Tech, Integrated for Production.",
        title:
          "글로벌 기술 솔루션을 제품 환경에 맞게 선정하고,\n라이선스 공급부터 통합·엔지니어링 지원까지\n책임집니다.",
      },
    ],
    identity: {
      description:
        "오큐브는 OPEN(열린 협업)과 CUBE(견고한 기술)가 만나 탄생했습니다.\n고객의 과제를 이해하고 AX · 임베디드 · SI 역량으로 운영 가능한\n제품과 시스템을 구축합니다.",
      emphasis: ["OPEN", "CUBE"],
      more: "자세히 보기",
    },
    business: {
      eyebrow: "BUSINESS",
      title: "세 가지 실행 역량",
      description:
        "현장의 데이터와 업무를 운영 가능한 제품·시스템으로\n구현합니다 — AI 전환(AX)·임베디드·SI",
      capabilities: [
        {
          title: "AI 전환(AX)",
          description:
            "설비·업무 데이터를 분석해 PoC(도입 전 효과를 확인하는 사전 검증)부터\nMLOps(모델 학습·배포·성능관리)까지 연결합니다.",
          tags: ["진단·PoC", "구축", "MLOps"],
        },
        {
          title: "임베디드",
          description:
            "글로벌 완성차 7개 그룹 양산 경험을 바탕으로\n차량 전장과 산업용 디바이스 SW를 개발·검증합니다.",
          tags: ["차량 전장", "임베디드", "보안(ISO 21434)"],
        },
        {
          title: "SI",
          description:
            "가전 플랫폼·금융 서비스·EV 충전 플랫폼 등 B2B·B2G 시스템을\n업무 분석부터 구축·이행·운영까지 수행합니다.",
          tags: ["B2B 서비스", "공공시스템", "구축·운영"],
        },
      ],
    },
    partners: {
      eyebrow: "PARTNERS & CLIENTS",
      title: "함께한 고객과 기술 파트너",
      description:
        "프로젝트를 수행한 주요 고객사와\n제품 공급·기술지원을 함께하는 글로벌 기술 파트너입니다.",
      ariaLabel: "오큐브 파트너 및 고객사",
    },
    cases: {
      eyebrow: "BUILD CASES",
      openingTitle: "산업의 요구를 이해하고, 실제 운영으로 증명한 구축 사례",
      panelTitle: "구축 사례",
      panelDescription:
        "산업의 요구를 정확히 이해하고, 실제 운영 환경에서 안정적으로 작동하는 소프트웨어와 시스템으로 완성한 오큐브의 프로젝트입니다.",
      allCases: "전체 구축 사례 보기",
      items: [
        {
          title: "AI Smart Optimizer — 열처리 조건 최적화",
          description: "열처리 설비의 이상을 감지하고 최적 제조 조건을 권고하는 제조 AI 시스템",
          bullets: [
            "열처리 상태 진단·이상 감지",
            "열질량 추정과 최적 조건 권고",
            "Edge Gateway 기반 현장 연계",
          ],
        },
        {
          title: "제지 공정 AI-OT 자율운영",
          description: "제지 공정의 설비·에너지·품질·안전을 하나로 연결한 자율운영 플랫폼",
          bullets: ["공정 데이터 통합·AI-OT", "에너지 사용량 최적화", "예지보전과 MLOps 운영"],
        },
        {
          title: "EV 충전 플랫폼 구축",
          description: "충전기 연동부터 관제·회원·결제까지 연결한 통합 운영 플랫폼",
          bullets: [
            "OCPP 기반 충전기 연동",
            "지도·관제·결제 시스템 통합",
            "회원·운영 관리와 EVCP 제품화",
          ],
        },
        {
          title: "차량 IVI CarPlay·Android Auto 개발·인증",
          description: "유·무선 스마트폰 연동 기능을 개발하고 글로벌 완성차 규격에 맞춰 인증",
          bullets: [
            "유·무선 CarPlay·Android Auto 개발",
            "다수 글로벌 OEM 사양 적용·인증",
            "클러스터 CarPlay Ultra 개발",
          ],
        },
        {
          title: "통합 금융 SI · 그룹 소통앱",
          description: "계열 금융 앱과 모바일 서비스를 다년간 구축·고도화·운영한 금융 SI",
          bullets: ["HCE 모바일 선불카드", "계열 8개사 그룹 소통앱", "금융 서비스 운영·고도화"],
        },
        {
          title: "ThinQ 홈 AIoT · webOS · 기업용 클라우드",
          description: "홈 AIoT 커넥티드 서비스와 webOS 앱, 기업용 클라우드 설계·구축",
          bullets: ["ThinQ 앱", "webOS 앱", "Pro:Centric · SuperSign"],
        },
      ],
    },
  },
  businessAx,
  businessEmbedded,
  businessSi,
  solutionCubeon,
  solutionFactoryq,
  solutionAgentq,
  solutionQdata,
  solutionQdrive,
  solutionEvcp,
  solutionQvision,
  licenseQt,
  licenseTelit,
  licenseToradex,
  licenseVisualon,
  licenseTuxera,
  licenseProtopie,
  about,
  history,
  references,
  location,
  privacy,
  contact,
  footer: {
    title: "산업과 비즈니스의 과제를 들려주세요",
    description:
      "남겨주신 내용은 담당 엔지니어가 직접 확인해, 도입 상담부터 기술 문의와 라이선스 견적까지 안내드립니다.",
    callouts: footerCallouts,
    offices: [
      ["SEOUL", "서울특별시 강서구 강서로 56가길 141, 케이엠빌딩 3층"],
      ["ANYANG", "경기도 안양시 동안구 LS로 142, 금정역SKV1 CENTER 722·723·710호"],
      ["DAEGU", "대구광역시 수성구 알파시티1로 31길 18"],
    ],
    navigation: [
      {
        label: "Business",
        links: [
          { label: "AX", href: "/business-ax.html" },
          { label: "Embedded", href: "/business-embedded.html" },
          { label: "SI", href: "/business-si.html" },
        ],
      },
      {
        label: "Solution",
        links: [
          { label: "Cubeon", href: "/solution-cubeon.html" },
          { label: "QData", href: "/solution-dataq.html" },
          { label: "QFactory", href: "/solution-factoryq.html" },
          { label: "AgentQ", href: "/solution-agentq.html" },
          { label: "QDrive", href: "/solution-qdrive.html" },
          { label: "EVCP", href: "/solution-evcp.html" },
          { label: "QVision", href: "/solution-traffic.html" },
        ],
      },
      {
        label: "Global Partners",
        links: [
          { label: "Qt", href: "/license-qt.html" },
          { label: "Telit Cinterion", href: "/license-telit.html" },
          { label: "Toradex", href: "/license-toradex.html" },
          { label: "VisualOn", href: "/license-visualon.html" },
          { label: "Tuxera", href: "/license-tuxera.html" },
          { label: "ProtoPie", href: "/license-protopie.html" },
        ],
      },
      {
        label: "Company",
        links: [
          { label: "About Ocube", href: "/about.html" },
          { label: "History", href: "/company.html" },
          { label: "Use Cases", href: "/references.html" },
          { label: "Locations", href: "/location.html" },
          { label: "Contact", href: "/contact.html" },
        ],
      },
    ],
    copyright: "Copyright © OCUBE Co., Ltd. All rights reserved.",
    privacyPolicy: "Privacy Policy",
  },
} as const;
