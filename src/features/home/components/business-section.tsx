import Link from "next/link";
import { sitePath } from "@/config/site-path";
import type { Locale } from "@/i18n";
import type { HomeContent } from "../types";
import styles from "./business-section.module.css";

export function BusinessSection({
  content,
  locale,
  moreLabel,
}: {
  content: HomeContent["business"];
  locale: Locale;
  moreLabel: string;
}) {
  return (
    <section id="business" className={styles.section}>
      <div className={styles.layout}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>{content.eyebrow}</p>
          <h2>{content.title}</h2>
          <p>{content.description}</p>
        </div>
        <div className={styles.list}>
          {content.capabilities.map((item, index) => (
            <article
              key={item.title}
              data-capability-card
              data-active={index === 0 ? "true" : "false"}
              className={styles.card}
            >
              <div className={styles.top}>
                <div className={styles.title}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.icon} alt="" />
                  <h3>{item.title}</h3>
                </div>
                <Link href={sitePath(locale, item.href)} className={styles.link}>
                  <span className={styles.linkContext}>{item.title}</span>
                  {moreLabel}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/home-refresh/arrow-right.svg" alt="" />
                </Link>
              </div>
              <p className={styles.description}>{item.description}</p>
              <div className={styles.chips}>
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
