import Image from "@/components/ui/asset-image";
import { heroVideos } from "@/content/hero-videos";
import {
  GlobalPartnerLines,
  GlobalPartnerMediaCardGroup,
  GlobalPartnerPage,
  GlobalPartnerReveal,
  GlobalPartnerSectionHeading,
} from "@/features/global-partner";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./license-telit-page.module.css";

const applicationIcons = [
  "/assets/license-telit/application-gateway.svg",
  "/assets/license-telit/application-tracking.png",
  "/assets/license-telit/application-telematics.png",
] as const;

export function LicenseTelitPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).licenseTelit;

  return (
    <GlobalPartnerPage
      locale={locale}
      footerCalloutKey="license-telit"
      hero={content.hero}
      heroHeadingId="telit-hero-title"
      backToTopLabel={content.backToTop}
      heroVideo={heroVideos.telit}
      overlayOpacity="50"
      compactEnglishTitle
      heroContentLayout="stacked"
    >
      <section className={styles.modules} aria-labelledby="telit-modules-title">
        <GlobalPartnerSectionHeading
          eyebrow={content.modules.eyebrow}
          title={content.modules.title}
          id="telit-modules-title"
        />
        <GlobalPartnerMediaCardGroup
          className={styles.modulesGrid}
          mediaClassName={styles.moduleMedia}
          cardsClassName={styles.moduleCards}
          image={{
            src: "/assets/license-telit/module.png",
            alt: content.modules.imageAlt,
            sizes: "(max-width: 900px) calc(100vw - 40px), 633px",
          }}
          items={content.modules.items}
        />
      </section>

      <section className={styles.applications} aria-labelledby="telit-applications-title">
        <GlobalPartnerSectionHeading
          eyebrow={content.applications.eyebrow}
          title={content.applications.title}
          id="telit-applications-title"
        />
        <p className={styles.applicationDescription}>
          <GlobalPartnerLines text={content.applications.description} />
        </p>
        <GlobalPartnerReveal className={styles.applicationGrid} group>
          {content.applications.items.map(([title, description], index) => (
            <article key={title}>
              <div className={styles.applicationTitle}>
                <Image src={applicationIcons[index]} alt="" width={32} height={32} />
                <h3>{title}</h3>
              </div>
              <p>
                <span className={styles.applicationText}>
                  <GlobalPartnerLines text={description} />
                </span>
              </p>
            </article>
          ))}
        </GlobalPartnerReveal>
      </section>
    </GlobalPartnerPage>
  );
}
