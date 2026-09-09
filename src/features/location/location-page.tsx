import { SubpageHero } from "@/components/ui/subpage-hero";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { officeMapQueries } from "@/content/location";
import { CompanyPageFrame } from "@/features/company";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./location-page.module.css";

export function LocationPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).location;

  return (
    <CompanyPageFrame locale={locale} backToTopLabel={content.backToTop} className={styles.page}>
      <SubpageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        description={content.hero.description}
        image="/assets/company/hero.webp"
        imageAlt={content.hero.imageAlt}
        headingId="location-hero-title"
        scrollLabel={content.hero.scroll}
        variant="solution"
        scrollLineFirst
        overlayTone="dark40"
        compactEnglishTitle
      />

      <section className={styles.locations} aria-labelledby="location-title">
        <div className={styles.locationsInner}>
          <h2 id="location-title">{content.sectionTitle}</h2>

          <div className={styles.officeList}>
            {content.offices.map((office, index) => (
              <ScrollReveal
                className={styles.officeCardReveal}
                threshold={0.14}
                rootMargin="0px 0px -7%"
                key={office.name}
              >
                <article className={styles.officeCard}>
                  <div className={styles.officeCopy}>
                    <h3>{office.name}</h3>
                    <dl>
                      {office.details.map((detail) => (
                        <div key={`${office.name}-${detail.label}`}>
                          <dt>{detail.label}</dt>
                          <dd>{detail.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className={styles.map}>
                    <iframe
                      src={`https://www.google.com/maps?q=${encodeURIComponent(officeMapQueries[index])}&z=16&hl=${locale}&output=embed`}
                      title={office.mapAlt}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </CompanyPageFrame>
  );
}
