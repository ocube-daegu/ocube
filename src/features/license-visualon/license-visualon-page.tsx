import type { ReactNode } from "react";
import { EmphasizedText } from "@/components/ui/text-lines";
import { heroVideos } from "@/content/hero-videos";
import {
  GlobalPartnerLines,
  GlobalPartnerPage,
  GlobalPartnerSectionHeading,
  GlobalPartnerStickyProgressSection,
  GlobalPartnerTextCardGrid,
} from "@/features/global-partner";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./license-visualon-page.module.css";

function TagList({ children }: { children: ReactNode }) {
  return <div className={styles.tags}>{children}</div>;
}

export function LicenseVisualonPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).licenseVisualon;

  return (
    <GlobalPartnerPage
      locale={locale}
      footerCalloutKey="license-visualon"
      hero={content.hero}
      heroHeadingId="visualon-hero-title"
      backToTopLabel={content.backToTop}
      heroVideo={heroVideos.visualon}
      overlayOpacity="50"
      compactEnglishTitle
      heroContentLayout="stacked"
    >
      <GlobalPartnerStickyProgressSection
        sectionId="visualon-products"
        headingId="visualon-products-title"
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
            <div>
              <h3>
                <GlobalPartnerLines text={item.title} />
              </h3>
              <p>
                <EmphasizedText
                  text={item.description}
                  emphasis={item.emphasis}
                  renderText={(text) => <GlobalPartnerLines text={text} />}
                />
              </p>
            </div>
            {item.tags.length > 0 && (
              <TagList>
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </TagList>
            )}
          </article>
        ))}
      </GlobalPartnerStickyProgressSection>

      <section className={styles.applications} aria-labelledby="visualon-applications-title">
        <GlobalPartnerSectionHeading
          eyebrow={content.applications.eyebrow}
          title={content.applications.title}
          id="visualon-applications-title"
        />
        <GlobalPartnerTextCardGrid
          className={styles.applicationGrid}
          items={content.applications.items}
        />
      </section>
    </GlobalPartnerPage>
  );
}
