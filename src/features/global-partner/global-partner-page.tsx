import type { ReactNode } from "react";
import { SitePageFrame } from "@/components/layout/site-page-frame";
import { SubpageHero } from "@/components/ui/subpage-hero";
import { TextLines as GlobalPartnerLines } from "@/components/ui/text-lines";
import type { FooterCalloutKey, Locale } from "@/i18n";
import styles from "./global-partner-page.module.css";

type GlobalPartnerHeroContent = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  description: string;
  imageAlt: string;
  scroll: string;
};

export function GlobalPartnerSectionHeading({
  eyebrow,
  title,
  id,
}: {
  eyebrow: string;
  title: string;
  id: string;
}) {
  return (
    <header className={styles.heading}>
      <p>{eyebrow}</p>
      <h2 id={id}>
        <GlobalPartnerLines text={title} />
      </h2>
    </header>
  );
}

export function GlobalPartnerPage({
  locale,
  footerCalloutKey,
  hero,
  heroHeadingId,
  backToTopLabel,
  children,
  heroVideo,
  overlayOpacity = "45",
  compactEnglishTitle = false,
  heroContentPosition = "center",
  heroContentLayout = "default",
}: {
  locale: Locale;
  footerCalloutKey: FooterCalloutKey;
  hero: GlobalPartnerHeroContent;
  heroHeadingId: string;
  backToTopLabel: string;
  children: ReactNode;
  heroVideo: string;
  overlayOpacity?: "45" | "50";
  compactEnglishTitle?: boolean;
  heroContentPosition?: "center" | "optical";
  heroContentLayout?: "default" | "stacked";
}) {
  return (
    <SitePageFrame
      locale={locale}
      footerCalloutKey={footerCalloutKey}
      backToTopLabel={backToTopLabel}
      backToTopThreshold={0.8}
      className={styles.page}
    >
      <SubpageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        subtitle={hero.subtitle}
        description={hero.description}
        image="/assets/global-partners/hero.webp"
        video={heroVideo}
        imageAlt={hero.imageAlt}
        headingId={heroHeadingId}
        scrollLabel={hero.scroll}
        variant="solution"
        scrollLineFirst
        overlayTone={overlayOpacity === "50" ? "dark50" : "dark45"}
        compactEnglishTitle={compactEnglishTitle}
        contentPosition={heroContentPosition}
        contentLayout={heroContentLayout}
      />
      {children}
    </SitePageFrame>
  );
}
