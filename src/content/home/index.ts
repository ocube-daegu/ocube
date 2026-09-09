import { getDictionary, type Locale } from "@/i18n";
import { capabilityConfig } from "./capabilities";
import { caseConfig } from "./cases";
import { slideMedia } from "./slides";

export { additionalPartnerLogos, clients, partners } from "./partners";

export function getHomeContent(locale: Locale) {
  const dictionary = getDictionary(locale);
  const messages = dictionary.home;
  return {
    ...messages,
    controls: {
      previousSlide: dictionary.common.previousSlide,
      nextSlide: dictionary.common.nextSlide,
      pauseSlides: dictionary.common.pauseSlides,
      playSlides: dictionary.common.playSlides,
    },
    slides: messages.slides.map((slide, index) => ({ ...slide, media: slideMedia[index] })),
    business: {
      ...messages.business,
      capabilities: messages.business.capabilities.map((item, index) => ({
        ...item,
        ...capabilityConfig[index],
      })),
    },
    cases: {
      ...messages.cases,
      items: messages.cases.items.map((item, index) => ({ ...item, ...caseConfig[index] })),
    },
  };
}
