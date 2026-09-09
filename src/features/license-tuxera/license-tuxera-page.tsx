import {
  GlobalPartnerLines,
  GlobalPartnerPage,
  GlobalPartnerSectionHeading,
  GlobalPartnerStickyProgressSection,
  GlobalPartnerTextCardGrid,
} from "@/features/global-partner";
import { heroVideos } from "@/content/hero-videos";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./license-tuxera-page.module.css";

export function LicenseTuxeraPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).licenseTuxera;

  return (
    <GlobalPartnerPage
      locale={locale}
      footerCalloutKey="license-tuxera"
      hero={content.hero}
      heroHeadingId="tuxera-hero-title"
      backToTopLabel={content.backToTop}
      heroVideo={heroVideos.tuxera}
      overlayOpacity="50"
      compactEnglishTitle
      heroContentLayout="stacked"
    >
      <GlobalPartnerStickyProgressSection
        sectionId="tuxera-products"
        headingId="tuxera-products-title"
        eyebrow={content.products.eyebrow}
        title={content.products.title}
        count={content.products.items.length}
        styles={{
          section: styles.products,
          inner: styles.productsInner,
          lead: styles.productIndex,
          progress: styles.progress,
          progressActive: styles.progressActive,
          list: styles.productCards,
        }}
      >
        {content.products.items.map((item) => (
          <article key={item.title} data-global-partner-progress-item>
            <h3>{item.title}</h3>
            <p>
              <GlobalPartnerLines text={item.description} />
            </p>
          </article>
        ))}
      </GlobalPartnerStickyProgressSection>

      <section className={styles.applications} aria-labelledby="tuxera-applications-title">
        <GlobalPartnerSectionHeading
          eyebrow={content.applications.eyebrow}
          title={content.applications.title}
          id="tuxera-applications-title"
        />
        <GlobalPartnerTextCardGrid
          className={styles.applicationGrid}
          items={content.applications.items}
        />
      </section>
    </GlobalPartnerPage>
  );
}
