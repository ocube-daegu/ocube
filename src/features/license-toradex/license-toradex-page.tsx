import Image from "@/components/ui/asset-image";
import { heroVideos } from "@/content/hero-videos";
import {
  GlobalPartnerLines,
  GlobalPartnerPage,
  GlobalPartnerReveal,
  GlobalPartnerSectionHeading,
} from "@/features/global-partner";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./license-toradex-page.module.css";

const benefitIcons = [
  "/assets/license-toradex/benefit-speed.png",
  "/assets/license-toradex/benefit-proven.png",
  "/assets/license-toradex/benefit-technology.png",
  "/assets/license-toradex/benefit-cost.png",
] as const;

const whyIcons = [
  "/assets/license-toradex/why-industrial.png",
  "/assets/license-toradex/why-family.svg",
  "/assets/license-toradex/why-development.png",
  "/assets/license-toradex/why-family.svg",
  "/assets/license-toradex/why-lifecycle.png",
  "/assets/license-toradex/why-industrial.png",
] as const;

export function LicenseToradexPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).licenseToradex;

  return (
    <GlobalPartnerPage
      locale={locale}
      footerCalloutKey="license-toradex"
      hero={content.hero}
      heroHeadingId="toradex-hero-title"
      backToTopLabel={content.backToTop}
      heroVideo={heroVideos.toradex}
      compactEnglishTitle
      heroContentLayout="stacked"
    >
      <section className={styles.som} aria-labelledby="toradex-som-title">
        <GlobalPartnerSectionHeading
          eyebrow={content.som.eyebrow}
          title={content.som.title}
          id="toradex-som-title"
        />
        <GlobalPartnerReveal className={styles.somCard}>
          <div className={styles.somMedia}>
            <Image
              src="/assets/license-toradex/som-diagram.png"
              alt={content.som.imageAlt}
              fill
              sizes="(max-width: 900px) calc(100vw - 80px), 552px"
            />
          </div>
          <div className={styles.somCopy}>
            <p>
              {content.som.leadBefore}
              <strong>{content.som.leadStrong}</strong>
              {content.som.leadAfter}
            </p>
            {content.som.paragraphs.map((paragraph) => (
              <p key={paragraph}>
                <GlobalPartnerLines text={paragraph} />
              </p>
            ))}
          </div>
        </GlobalPartnerReveal>
      </section>

      <section className={styles.benefits} aria-labelledby="toradex-benefits-title">
        <GlobalPartnerSectionHeading
          eyebrow={content.benefits.eyebrow}
          title={content.benefits.title}
          id="toradex-benefits-title"
        />
        <GlobalPartnerReveal className={styles.benefitsBody} group>
          <article className={styles.featureCard}>
            <div className={styles.featureMedia}>
              <Image
                src="/assets/license-toradex/carrier-board.png"
                alt={content.benefits.featureImageAlt}
                fill
                sizes="300px"
              />
            </div>
            <div>
              <h3>{content.benefits.featureTitle}</h3>
              <p>
                <GlobalPartnerLines text={content.benefits.featureDescription} />
              </p>
            </div>
          </article>
          <div className={styles.benefitGrid}>
            {content.benefits.items.map(([title, description], index) => (
              <article key={title}>
                <span>
                  <Image src={benefitIcons[index]} alt="" width={56} height={56} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>
                    <GlobalPartnerLines text={description} />
                  </p>
                </div>
              </article>
            ))}
          </div>
        </GlobalPartnerReveal>
      </section>

      <section className={styles.why} aria-labelledby="toradex-why-title">
        <GlobalPartnerSectionHeading
          eyebrow={content.why.eyebrow}
          title={content.why.title}
          id="toradex-why-title"
        />
        <p className={styles.whyDescription}>
          <GlobalPartnerLines text={content.why.description} />
        </p>
        <GlobalPartnerReveal className={styles.whyGrid} group>
          {content.why.items.map(([title, description], index) => (
            <article key={title}>
              <div className={styles.whyTitle}>
                <Image src={whyIcons[index]} alt="" width={32} height={32} />
                <h3>{title}</h3>
              </div>
              <p>
                <GlobalPartnerLines text={description} />
              </p>
            </article>
          ))}
        </GlobalPartnerReveal>
      </section>
    </GlobalPartnerPage>
  );
}
