import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getHomeContent } from "@/content/home";
import type { Locale } from "@/i18n";
import { BusinessSection } from "./components/business-section";
import { CasesSection } from "./components/cases-section";
import { HomeHero } from "./components/home-hero";
import { IdentitySection } from "./components/identity-section";
import { PartnersSection } from "./components/partners-section";
import { HomeInteractions } from "./home-interactions";

export function HomePage({ locale }: { locale: Locale }) {
  const home = getHomeContent(locale);

  return (
    <>
      <SiteHeader locale={locale} />
      <HomeInteractions />
      <main id="main-content">
        <HomeHero content={home} />
        <IdentitySection content={home.identity} />
        <BusinessSection content={home.business} locale={locale} moreLabel={home.identity.more} />
        <CasesSection content={home.cases} locale={locale} />
        <PartnersSection content={home.partners} />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
