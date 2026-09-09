import { heroVideos } from "@/content/hero-videos";

export const embeddedMedia = {
  hero: "/assets/business-embedded/hero.webp",
  heroVideo: heroVideos.embedded,
  steps: Array.from(
    { length: 6 },
    (_, index) => `/assets/business-embedded/step-${String(index + 1).padStart(2, "0")}.png`,
  ),
  projects: [
    "/assets/business-embedded/project-case-01.webp",
    "/assets/business-embedded/project-case-02.webp",
    "/assets/business-embedded/project-case-03.webp",
  ],
} as const;
