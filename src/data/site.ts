import type { HeroSlide } from "@/types/site";

export const heroSlides = [
  {
    key: "AX",
    eyebrow: "AX, From Intelligence to Action.",
    title:
      "산업 데이터를 AI 판단과 현장 실행에 연결해, 반복 업무와 설비 운영의 자동화를 지원합니다.",
    tags: "데이터 · AI · 에이전트 · 최적화 · 현장 운영 연계",
    video: "/assets/videos/home/ax.mp4",
    poster: "/assets/videos/home/ax-poster.jpg",
  },
  {
    key: "EMBEDDED",
    eyebrow: "Embedded, Built for Reliability.",
    title:
      "차량 전장과 산업용 디바이스 SW를 설계·통합하고, 양산 기준에 따라 신뢰성과 보안을 검증합니다.",
    tags: "Automotive · Linux · QNX · Qt · AUTOSAR · Security",
    video: "/assets/videos/home/embedded.mp4",
    poster: "/assets/videos/home/embedded-poster.jpg",
  },
  {
    key: "SI",
    eyebrow: "SI, Engineered for Reliability.",
    title: "복잡한 B2B·B2G 업무를 안정적인 시스템으로 연결하고, 구축 이후 운영까지 책임집니다.",
    tags: "B2B · B2G · Data · Platform · Security · Operations",
    video: "/assets/videos/home/si.mp4",
    poster: "/assets/videos/home/si-poster.png",
  },
  {
    key: "GLOBAL TECH",
    eyebrow: "Global Tech, Integrated for Production.",
    title:
      "글로벌 기술 솔루션을 제품 환경에 맞게 선정하고, 라이선스 공급부터 통합·엔지니어링 지원까지 책임집니다.",
    tags: "Qt · Telit Cinterion · Toradex · VisualOn · Tuxera · ProtoPie",
    poster: "/assets/videos/home/global-tech-poster.jpg",
  },
] satisfies HeroSlide[];
