import { heroVideos } from "@/content/hero-videos";

export const axMedia = {
  hero: "/assets/business-ax/hero.webp",
  heroVideo: heroVideos.ax,
  steps: [
    "/assets/business-ax/step-01.png",
    "/assets/business-ax/step-02.png",
    "/assets/business-ax/step-03.png",
    "/assets/business-ax/step-04.png",
    "/assets/business-ax/step-05.png",
    "/assets/business-ax/step-06.png",
  ],
  applicationBackground: "/assets/business-ax/application-main.webp",
  applicationIcons: [
    "/assets/business-ax/application-01.png",
    "/assets/business-ax/application-02.png",
    "/assets/business-ax/application-03.png",
    "/assets/business-ax/application-01.png",
    "/assets/business-ax/application-public.svg",
  ],
  projects: [
    "/assets/business-ax/project-case-01.webp",
    "/assets/business-ax/project-case-02.webp",
    "/assets/business-ax/project-case-03.webp",
  ],
} as const;
