import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { BusinessPage, BusinessSectionHeading } from "@/features/business";
import { embeddedMedia } from "@/content/business/embedded";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./business-embedded-page.module.css";

const sharedMedia = {
  ...embeddedMedia,
  checkIcon: "/assets/business-embedded/check.svg",
  arrowIcon: "/assets/business-embedded/arrow-right.svg",
};

export function BusinessEmbeddedPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).businessEmbedded;

  return (
    <BusinessPage
      locale={locale}
      footerCalloutKey="business-embedded"
      idPrefix="embedded"
      content={content}
      media={sharedMedia}
      styles={styles}
      progressThreshold={0.7}
      revealProjects
      beforeProcess={<CapabilitiesSection content={content.capabilities} />}
    />
  );
}

function CapabilitiesSection({
  content,
}: {
  content: ReturnType<typeof getDictionary>["businessEmbedded"]["capabilities"];
}) {
  return (
    <section className={styles.capabilities} aria-labelledby="embedded-capabilities-title">
      <BusinessSectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        id="embedded-capabilities-title"
        styles={styles}
      />
      <ScrollReveal className={styles.capabilityGrid} threshold={0.1} rootMargin="0px 0px -6%">
        {content.items.map((item) => (
          <article key={item.title} className={styles.capabilityCard} data-embedded-capability>
            <h3>
              <span aria-hidden="true" />
              {item.title}
            </h3>
            <p>{item.description}</p>
          </article>
        ))}
      </ScrollReveal>
    </section>
  );
}
