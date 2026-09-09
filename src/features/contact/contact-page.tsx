import Image from "@/components/ui/asset-image";
import { SitePageFrame } from "@/components/layout/site-page-frame";
import { SubpageHero } from "@/components/ui/subpage-hero";
import { sitePath } from "@/config/site-path";
import { getDictionary, type Locale } from "@/i18n";
import { ContactForm } from "./contact-form";
import styles from "./contact-page.module.css";

const directIcons = [
  "/assets/contact/icon-mail.svg",
  "/assets/contact/icon-phone.svg",
  "/assets/contact/icon-place.svg",
] as const;

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className={styles.sectionHeading}>
      <p>{eyebrow}</p>
      <h2>{title}</h2>
    </header>
  );
}

export function ContactPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).contact;

  return (
    <SitePageFrame
      locale={locale}
      backToTopLabel={content.backToTop}
      backToTopThreshold={0.8}
      className={styles.page}
      mainClassName={styles.main}
    >
      <SubpageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        description={content.hero.description}
        image="/assets/contact/contact-bg.webp"
        imageAlt={content.hero.imageAlt}
        headingId="contact-hero-title"
        scrollLabel={content.hero.scroll}
        variant="solution"
        scrollLineFirst
        overlayTone="dark25"
        compactEnglishTitle
        contentPosition="contact"
      />

      <section className={styles.inquiry} aria-labelledby="contact-inquiry-title">
        <div id="contact-inquiry-title">
          <SectionHeading eyebrow={content.inquiry.eyebrow} title={content.inquiry.title} />
        </div>
        <ContactForm
          locale={locale}
          content={content.inquiry}
          privacyHref={sitePath(locale, "/privacy.html")}
        />
      </section>

      <section className={styles.direct} aria-labelledby="contact-direct-title">
        <div id="contact-direct-title">
          <SectionHeading eyebrow={content.direct.eyebrow} title={content.direct.title} />
        </div>
        <div className={styles.directGrid}>
          {content.direct.items.map((item, index) => {
            const valueLines = index === 1 ? item.value.split(" · ") : [item.value];
            const renderedValue = valueLines.map((value) => <span key={value}>{value}</span>);
            return (
              <article className={styles.directCard} key={item.title}>
                <span className={styles.directIcon}>
                  <Image
                    src={directIcons[index]}
                    alt=""
                    width={32}
                    height={32}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  {"href" in item ? (
                    <a href={item.href}>{renderedValue}</a>
                  ) : (
                    <p>{renderedValue}</p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </SitePageFrame>
  );
}
