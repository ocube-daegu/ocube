import Image from "@/components/ui/asset-image";
import { SubpageHero } from "@/components/ui/subpage-hero";
import { EmphasizedText } from "@/components/ui/text-lines";
import { CompanyPageFrame, CompanySectionHeading } from "@/features/company";
import { heroVideos } from "@/content/hero-videos";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./history-page.module.css";
import { HistoryTimelineProgress } from "./history-timeline-progress";

export function HistoryPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).history;

  return (
    <CompanyPageFrame locale={locale} backToTopLabel={content.backToTop} className={styles.page}>
      <SubpageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        description={content.hero.description}
        image="/assets/company/hero.webp"
        video={heroVideos.history}
        imageAlt={content.hero.imageAlt}
        headingId="history-hero-title"
        scrollLabel={content.hero.scroll}
        variant="solution"
        scrollLineFirst
        overlayTone="dark40"
        compactEnglishTitle
      />

      <section id="history" className={styles.history} aria-labelledby="history-title">
        <div className={styles.historyInner}>
          <CompanySectionHeading
            eyebrow={content.timeline.eyebrow}
            title={content.timeline.title}
            id="history-title"
          />

          <HistoryTimelineProgress className={styles.timeline}>
            {content.timeline.groups.map((group) => (
              <article className={styles.timelineRow} key={group.period}>
                <div className={styles.periodOverview}>
                  <h3>
                    {group.period}
                    {group.range && <span>{group.range}</span>}
                  </h3>
                  <div className={styles.periodCard}>
                    <h4>{group.title}</h4>
                    <p>{group.description}</p>
                  </div>
                </div>
                <div className={styles.milestones}>
                  <div className={styles.timelineAxis} data-timeline-axis aria-hidden="true">
                    <Image
                      src="/assets/history/timeline-marker.svg"
                      alt=""
                      width={30}
                      height={30}
                    />
                  </div>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item.text}>
                        <EmphasizedText
                          text={item.text}
                          emphasis={item.emphasis}
                          renderText={(text) => text}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </HistoryTimelineProgress>
        </div>
      </section>
    </CompanyPageFrame>
  );
}
