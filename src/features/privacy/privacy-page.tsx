import Image from "@/components/ui/asset-image";
import Link from "next/link";
import { SitePageFrame } from "@/components/layout/site-page-frame";
import { siteConfig } from "@/config/site";
import { sitePath } from "@/config/site-path";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./privacy-page.module.css";

export function PrivacyPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).privacy;

  return (
    <SitePageFrame
      locale={locale}
      backToTopLabel={content.backToTop}
      backToTopThreshold={0.8}
      headerTone="light"
      mainClassName={styles.main}
    >
      <header className={styles.heading}>
        <p>{content.eyebrow}</p>
        <h1>{content.title}</h1>
      </header>

      <div className={styles.content}>
        <article className={styles.policy} aria-label={content.title}>
          <aside className={styles.notice}>
            <p>
              <strong>{content.notice.title}</strong>
              <span aria-hidden="true"> — </span>
              {content.notice.paragraphs[0]}
            </p>
            <p>{content.notice.paragraphs[1]}</p>
          </aside>

          <div className={styles.sections}>
            {content.sections.map((section) => (
              <section className={styles.section} key={section.title}>
                <h2>{section.title}</h2>
                <div className={styles.paragraphs}>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.items.length > 0 && (
                  <ul>
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <section className={styles.section}>
              <h2>{content.contact.title}</h2>
              <p>{content.contact.description}</p>
              <ul className={styles.contacts}>
                <li>
                  {content.contact.emailLabel}:{" "}
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </li>
                <li>
                  {content.contact.phoneLabel}:{" "}
                  <a href={`tel:${siteConfig.phone.replaceAll("-", "")}`}>{siteConfig.phone}</a>
                </li>
              </ul>
            </section>

            <p className={styles.effectiveDate}>{content.effectiveDate}</p>
          </div>
        </article>

        <Link className={styles.backLink} href={sitePath(locale, "/contact.html")}>
          {content.backToContact}
          <Image
            src="/assets/license-qt/arrow-blue.svg"
            alt=""
            width={24}
            height={24}
            aria-hidden="true"
          />
        </Link>
      </div>
    </SitePageFrame>
  );
}
