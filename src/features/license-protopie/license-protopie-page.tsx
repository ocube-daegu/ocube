import Image from "@/components/ui/asset-image";
import { heroVideos } from "@/content/hero-videos";
import {
  GlobalPartnerLines,
  GlobalPartnerPage,
  GlobalPartnerReveal,
  GlobalPartnerSectionHeading,
  GlobalPartnerTextCardGrid,
} from "@/features/global-partner";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./license-protopie-page.module.css";

const industryIcons = [
  "/assets/license-protopie/mobile-web.png",
  "/assets/license-protopie/automotive-hmi.png",
  "/assets/license-protopie/iot-wearable.png",
  "/assets/license-protopie/kiosk-appliance.png",
] as const;

export function LicenseProtopiePage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).licenseProtopie;

  return (
    <GlobalPartnerPage
      locale={locale}
      footerCalloutKey="license-protopie"
      hero={content.hero}
      heroHeadingId="protopie-hero-title"
      backToTopLabel={content.backToTop}
      heroVideo={heroVideos.protopie}
      overlayOpacity="50"
      compactEnglishTitle
      heroContentLayout="stacked"
    >
      <section className={styles.technology} aria-labelledby="protopie-technology-title">
        <GlobalPartnerSectionHeading
          eyebrow={content.technology.eyebrow}
          title={content.technology.title}
          id="protopie-technology-title"
        />
        <div className={styles.technologyContent}>
          <GlobalPartnerReveal className={styles.technologyImage}>
            <Image
              src="/assets/license-protopie/core-technology.png"
              alt={content.technology.imageAlt}
              width={665}
              height={524}
            />
          </GlobalPartnerReveal>
          <GlobalPartnerTextCardGrid
            className={styles.technologyGrid}
            items={content.technology.items}
            reveal={false}
          />
        </div>
      </section>

      <section className={styles.industries} aria-labelledby="protopie-industries-title">
        <GlobalPartnerSectionHeading
          eyebrow={content.industries.eyebrow}
          title={content.industries.title}
          id="protopie-industries-title"
        />
        <GlobalPartnerReveal className={styles.industryGrid} group>
          {content.industries.items.map(([title, description], index) => (
            <article key={title}>
              <span className={styles.industryIcon} aria-hidden="true">
                <Image src={industryIcons[index]} alt="" width={56} height={56} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>
                  <GlobalPartnerLines text={description} />
                </p>
              </div>
            </article>
          ))}
        </GlobalPartnerReveal>
      </section>
    </GlobalPartnerPage>
  );
}
