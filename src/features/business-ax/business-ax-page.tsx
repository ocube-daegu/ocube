import Image from "@/components/ui/asset-image";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { BusinessPage, BusinessSectionHeading } from "@/features/business";
import { axMedia } from "@/content/business/ax";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./business-ax-page.module.css";

const sharedMedia = {
  ...axMedia,
  checkIcon: "/assets/business-ax/check.svg",
  arrowIcon: "/assets/business-ax/arrow-right.svg",
  rotateFirstProjectImage: true,
};

export function BusinessAxPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).businessAx;

  return (
    <BusinessPage
      locale={locale}
      footerCalloutKey="business-ax"
      idPrefix="ax"
      content={content}
      media={sharedMedia}
      styles={styles}
      progressThreshold={0.75}
      revealProjects
      afterProcess={<ApplicationsSection content={content.applications} />}
    />
  );
}

function ApplicationsSection({
  content,
}: {
  content: ReturnType<typeof getDictionary>["businessAx"]["applications"];
}) {
  return (
    <section className={styles.applications} aria-labelledby="ax-applications-title">
      <BusinessSectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
        id="ax-applications-title"
        styles={styles}
      />
      <ScrollReveal className={styles.applicationGrid} threshold={0.1} rootMargin="0px 0px -6%">
        {content.items.map((item, index) => (
          <article
            key={item.title}
            data-application-card={index === 0 ? "primary" : "secondary"}
            className={index === 0 ? styles.applicationPrimary : styles.applicationCard}
          >
            {index === 0 && (
              <Image
                src={axMedia.applicationBackground}
                alt=""
                fill
                sizes="(max-width: 600px) calc(100vw - 32px), (max-width: 900px) calc(100vw - 40px), (max-width: 1180px) calc(100vw - 80px), 430px"
                className={styles.applicationBackground}
              />
            )}
            <div className={styles.applicationIcon}>
              <Image src={axMedia.applicationIcons[index]} alt="" width={104} height={104} />
            </div>
            <div className={styles.applicationCopy}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </ScrollReveal>
    </section>
  );
}
