import type { ReactNode } from "react";
import Image from "@/components/ui/asset-image";
import Link from "next/link";
import { sitePath } from "@/config/site-path";
import { heroVideos } from "@/content/hero-videos";
import {
  GlobalPartnerLines,
  GlobalPartnerMediaCardGroup,
  GlobalPartnerPage,
  GlobalPartnerReveal,
  GlobalPartnerSectionHeading,
  GlobalPartnerTextCardGrid,
} from "@/features/global-partner";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./license-qt-page.module.css";

const portfolioIcons = [
  "/assets/license-qt/portfolio-porting.png",
  "/assets/license-qt/portfolio-aircon.png",
  "/assets/license-qt/portfolio-chiller.png",
  "/assets/license-qt/portfolio-audio.png",
] as const;

const supportIcons = [
  "/assets/license-qt/support-licensing.png",
  "/assets/license-qt/support-supply.svg",
  "/assets/license-qt/support-consulting.png",
] as const;

function ArrowLink({
  href,
  children,
  blue = false,
}: {
  href: string;
  children: ReactNode;
  blue?: boolean;
}) {
  return (
    <a
      className={`${styles.button} ${blue ? styles.buttonBlue : ""}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <Image
        src={blue ? "/assets/license-qt/arrow-blue.svg" : "/assets/license-qt/arrow-black.svg"}
        alt=""
        width={24}
        height={24}
      />
    </a>
  );
}

export function LicenseQtPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).licenseQt;
  const localize = (href: string) => sitePath(locale, href);

  return (
    <GlobalPartnerPage
      locale={locale}
      footerCalloutKey="license-qt"
      hero={content.hero}
      heroHeadingId="qt-hero-title"
      backToTopLabel={content.backToTop}
      heroVideo={heroVideos.qt}
      heroContentPosition="optical"
      heroContentLayout="stacked"
    >
      <section className={styles.framework} aria-labelledby="qt-framework-title">
        <GlobalPartnerSectionHeading
          eyebrow={content.framework.eyebrow}
          title={content.framework.title}
          id="qt-framework-title"
        />
        <GlobalPartnerTextCardGrid
          className={styles.frameworkGrid}
          items={content.framework.items}
        />
        <GlobalPartnerReveal className={styles.buttonReveal}>
          <ArrowLink href="https://www.qt.io/product/framework">{content.framework.link}</ArrowLink>
        </GlobalPartnerReveal>
      </section>

      <section className={styles.tools} aria-labelledby="qt-tools-title">
        <GlobalPartnerSectionHeading
          eyebrow={content.tools.eyebrow}
          title={content.tools.title}
          id="qt-tools-title"
        />
        <GlobalPartnerMediaCardGroup
          className={styles.toolsGrid}
          mediaClassName={styles.toolsMedia}
          cardsClassName={styles.toolCards}
          image={{
            src: "/assets/license-qt/qt-creator.webp",
            alt: content.tools.imageAlt,
            sizes: "(max-width: 900px) calc(100vw - 40px), 633px",
          }}
          items={content.tools.items}
        />
        <GlobalPartnerReveal className={styles.buttonReveal}>
          <ArrowLink href="https://www.qt.io/product/development-tools" blue>
            {content.tools.link}
          </ArrowLink>
        </GlobalPartnerReveal>
      </section>

      <section className={styles.support} aria-labelledby="qt-support-title">
        <GlobalPartnerSectionHeading
          eyebrow={content.support.eyebrow}
          title={content.support.title}
          id="qt-support-title"
        />
        <p className={styles.supportDescription}>
          <GlobalPartnerLines text={content.support.description} />
        </p>
        <GlobalPartnerReveal className={styles.supportGrid} group>
          {content.support.items.map(([title, description], index) => (
            <article key={title}>
              <div className={styles.supportTitle}>
                <Image src={supportIcons[index]} alt="" width={32} height={32} />
                <h3>{title}</h3>
              </div>
              <p>
                <GlobalPartnerLines text={description} />
              </p>
              <Link href={localize("/contact.html")}>
                {content.support.contact}
                <Image src="/assets/license-qt/arrow-blue.svg" alt="" width={24} height={24} />
              </Link>
            </article>
          ))}
        </GlobalPartnerReveal>
      </section>

      <section className={styles.portfolio} aria-labelledby="qt-portfolio-title">
        <GlobalPartnerSectionHeading
          eyebrow={content.portfolio.eyebrow}
          title={content.portfolio.title}
          id="qt-portfolio-title"
        />
        <GlobalPartnerReveal className={styles.portfolioGrid} group>
          {content.portfolio.items.map(([title, description], index) => (
            <article key={title}>
              <span>
                <Image src={portfolioIcons[index]} alt="" width={56} height={56} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </GlobalPartnerReveal>
        <GlobalPartnerReveal className={styles.buttonReveal}>
          <ArrowLink href="https://www.qt.io">{content.portfolio.link}</ArrowLink>
        </GlobalPartnerReveal>
      </section>
    </GlobalPartnerPage>
  );
}
