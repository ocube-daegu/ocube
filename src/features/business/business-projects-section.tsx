import Image from "@/components/ui/asset-image";
import Link from "next/link";
import { sitePath } from "@/config/site-path";
import type { Locale } from "@/i18n";
import { BusinessProjectGrid } from "./business-interactions";
import styles from "./business-projects-section.module.css";

type BusinessProject = {
  title: string;
  description: string;
  alt: string;
  bullets: readonly string[];
};

type BusinessProjectsContent = {
  eyebrow: string;
  title: string;
  description: string;
  more: string;
  items: readonly BusinessProject[];
};

export function BusinessProjectsSection({
  locale,
  idPrefix,
  content,
  projectImages,
  checkIcon,
  arrowIcon,
  rotateFirstImage = false,
  reveal,
}: {
  locale: Locale;
  idPrefix: string;
  content: BusinessProjectsContent;
  projectImages: readonly string[];
  checkIcon: string;
  arrowIcon: string;
  rotateFirstImage?: boolean;
  reveal: boolean;
}) {
  return (
    <section
      className={styles.projects}
      aria-labelledby={`${idPrefix}-projects-title`}
      data-business-projects-section
      data-business-variant={idPrefix}
    >
      <header className={styles.sectionHeading}>
        <p className={styles.eyebrow}>{content.eyebrow}</p>
        <h2 id={`${idPrefix}-projects-title`}>{content.title}</h2>
        <p className={styles.description}>{content.description}</p>
      </header>

      <BusinessProjectGrid reveal={reveal} styles={styles}>
        {content.items.map((item, index) => (
          <article key={item.title} className={styles.projectCard} data-business-project>
            <div
              className={`${styles.projectImage} ${index === 0 && rotateFirstImage ? styles.projectImageRotated : ""}`}
            >
              <Image
                src={projectImages[index]}
                alt={item.alt}
                fill
                sizes="(max-width: 900px) calc(100vw - 72px), (max-width: 1180px) calc((100vw - 200px) / 2), 359px"
              />
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <ul>
              {item.bullets.map((bullet) => (
                <li key={bullet}>
                  <Image src={checkIcon} alt="" width={24} height={24} />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </BusinessProjectGrid>

      <Link className={styles.moreLink} href={sitePath(locale, "/references.html")}>
        {content.more}
        <Image src={arrowIcon} alt="" width={24} height={24} />
      </Link>
    </section>
  );
}
