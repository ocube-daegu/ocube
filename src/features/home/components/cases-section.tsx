import Link from "next/link";
import { sitePath } from "@/config/site-path";
import { resolveImageAsset } from "@/generated/image-assets";
import type { Locale } from "@/i18n";
import type { CSSProperties } from "react";
import type { HomeContent } from "../types";
import { CaseMarquee } from "./case-marquee";
import styles from "./cases-section.module.css";

function CaseCards({
  items,
  locale,
  duplicate = false,
}: {
  items: HomeContent["cases"]["items"];
  locale: Locale;
  duplicate?: boolean;
}) {
  return (
    <div data-case-row className={styles.row} aria-hidden={duplicate || undefined}>
      {items.map((item) => (
        <Link
          key={item.title}
          href={sitePath(locale, item.href)}
          tabIndex={duplicate ? -1 : undefined}
          className={styles.card}
          style={{ "--case-accent": item.accent } as CSSProperties}
        >
          <div className={styles.visual}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={resolveImageAsset(item.image)} alt="" loading="lazy" />
          </div>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <ul>
            {item.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </Link>
      ))}
    </div>
  );
}

export function CasesSection({
  content,
  locale,
}: {
  content: HomeContent["cases"];
  locale: Locale;
}) {
  return (
    <section id="references" data-cases-section className={styles.section}>
      <div className={styles.stage}>
        <div data-cases-opening className={styles.opening}>
          <h2>{content.openingTitle}</h2>
        </div>
        <div data-cases-panel className={styles.panel}>
          <div className={styles.background} />
          <div className={styles.head}>
            <span>{content.eyebrow}</span>
            <h2>{content.panelTitle}</h2>
            <p>{content.panelDescription}</p>
          </div>
          <CaseMarquee className={styles.marquee}>
            <div className={styles.track} data-cases-track>
              <CaseCards items={content.items} locale={locale} />
              <CaseCards items={content.items} locale={locale} duplicate />
            </div>
          </CaseMarquee>
          <Link href={sitePath(locale, "/references.html")} className={styles.more}>
            {content.allCases} →
          </Link>
        </div>
      </div>
    </section>
  );
}
