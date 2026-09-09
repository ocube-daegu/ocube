import Image from "@/components/ui/asset-image";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { BusinessPage, BusinessSectionHeading } from "@/features/business";
import { siMedia } from "@/content/business/si";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./business-si-page.module.css";

const sharedMedia = {
  ...siMedia,
  checkIcon: "/assets/business-embedded/check.svg",
  arrowIcon: "/assets/business-embedded/arrow-right.svg",
};

type ApplicationIcon = keyof typeof siMedia.applications;

export function BusinessSiPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).businessSi;

  return (
    <BusinessPage
      locale={locale}
      footerCalloutKey="business-si"
      idPrefix="si"
      content={content}
      media={sharedMedia}
      styles={styles}
      progressThreshold={0.7}
      revealProjects
      afterProcess={<ApplicationsSection content={content.applications} />}
    />
  );
}

function ApplicationsSection({
  content,
}: {
  content: ReturnType<typeof getDictionary>["businessSi"]["applications"];
}) {
  return (
    <section className={styles.applications} aria-labelledby="si-applications-title">
      <BusinessSectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
        id="si-applications-title"
        styles={styles}
      />
      <ScrollReveal className={styles.applicationGrid} threshold={0.1} rootMargin="0px 0px -6%">
        {content.items.map((item) => (
          <article key={item.title} className={styles.applicationCard} data-si-application>
            <div className={styles.applicationTitle}>
              <Image
                src={siMedia.applications[item.icon as ApplicationIcon]}
                alt=""
                width={32}
                height={32}
              />
              <h3>{item.title}</h3>
            </div>
            <p>{item.description}</p>
          </article>
        ))}
      </ScrollReveal>
    </section>
  );
}
