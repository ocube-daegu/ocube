import { heroVideos } from "@/content/hero-videos";

export const siMedia = {
  hero: "/assets/business-si/hero.webp",
  heroVideo: heroVideos.si,
  steps: Array.from(
    { length: 6 },
    (_, index) => `/assets/business-si/step-${String(index + 1).padStart(2, "0")}.png`,
  ),
  applications: {
    financial: "/assets/business-si/application-01.png",
    enterprise: "/assets/business-si/application-enterprise.svg",
    public: "/assets/business-si/application-02.png",
    smartHome: "/assets/business-si/application-03.png",
  },
  projects: [
    "/assets/business-si/project-case-01.webp",
    "/assets/business-si/project-case-02.webp",
    "/assets/business-si/project-case-03.webp",
  ],
} as const;
