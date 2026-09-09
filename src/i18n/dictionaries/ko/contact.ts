export const contact = {
  metadataTitle: "문의 — 오큐브",
  metadataDescription:
    "오큐브(주) 프로젝트 문의 — 산업 AI·임베디드·SI·엔지니어링 지원. 대표전화 053-313-5333, manager@ocube.co.kr.",
  hero: {
    eyebrow: "CONTACT",
    title: "산업과 비즈니스의 과제를 들려주세요",
    description:
      "남겨주신 내용은 담당 엔지니어가 직접 확인해,\n도입 상담부터 기술 문의와 라이선스 견적까지 안내드립니다.",
    imageAlt: "유리 외벽의 현대적인 업무용 건물",
    scroll: "SCROLL",
  },
  inquiry: {
    eyebrow: "Inquiry",
    title: "프로젝트 상담 요청",
    note: "남겨주신 문의 내용은 담당 엔지니어가 확인 후 기재해 주신 이메일로 회신드립니다.",
    typeLabel: "문의 유형",
    types: [
      {
        id: "ai_project",
        label: "AI 프로젝트",
      },
      { id: "embedded", label: "임베디드 소프트웨어 · 차량 전장 · 디바이스" },
      { id: "si", label: "SI 시스템 구축" },
      {
        id: "license",
        label: "제품 및 라이선스 문의 (Qt, Toradex, VisualOn, ProtoPie, Tuxera)",
      },
      { id: "etc", label: "기타" },
    ],
    nameLabel: "성함 / 회사",
    namePlaceholder: "홍길동 / 회사명",
    emailLabel: "회신 이메일",
    emailPlaceholder: "name@company.com",
    messageLabel: "문의 내용",
    messagePlaceholder: "현재 상황과 해결하고 싶은 문제를 알려주세요.",
    consentRequired: "(필수)",
    consent:
      "이메일 문의를 위해 개인정보 수집·이용에 동의합니다. 수집한 개인정보는 회신 및 상담 목적으로만 사용하며, 처리방침에 따라 보관·파기합니다.",
    privacyLink: "개인정보처리방침 전문 보기 ↗",
    submit: "문의하기",
    sending: "문의 전송 중...",
    sent: "문의가 성공적으로 접수되었습니다. 빠른 시일 내에 기재해 주신 이메일로 회신드리겠습니다.",
    error:
      "메일 전송 중 오류가 발생했습니다. 잠시 후 다시 시도해 주시거나 manager@ocube.co.kr로 직접 문의해 주세요.",
  },
  direct: {
    eyebrow: "Direct",
    title: "직접 연락",
    items: [
      { title: "이메일", value: "manager@ocube.co.kr", href: "mailto:manager@ocube.co.kr" },
      {
        title: "대표전화",
        value: "053-313-5333 (대구) · 070-4010-5704 (서울)",
        href: "tel:0533135333",
      },
      { title: "거점", value: "서울 · 안양 · 대구" },
    ],
  },
  backToTop: "맨 위로",
} as const;
