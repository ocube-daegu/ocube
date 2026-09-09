import Image from "@/components/ui/asset-image";
import { heroVideos } from "@/content/hero-videos";
import {
  SolutionFeatureList,
  SolutionIconCardGrid,
  SolutionLines,
  SolutionPage,
  SolutionReveal,
  SolutionSection,
  SolutionStaggeredReveal,
  SolutionTextCardGrid,
} from "@/features/solution";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./solution-qvision-page.module.css";

const overviewIcons = [
  "/assets/solution-qvision/overview-object-recognition.png",
  "/assets/solution-qvision/overview-traffic-flow.png",
  "/assets/solution-qvision/overview-incident-detection.png",
  "/assets/solution-qvision/overview-control-notification.png",
] as const;

const FEATURE_IMAGES = [
  { src: "/assets/solution-qvision/traffic.webp", width: 1672, height: 941 },
  { src: "/assets/solution-qvision/pothole.webp", width: 1672, height: 941 },
] as const;

export function SolutionQvisionPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).solutionQvision;

  return (
    <SolutionPage
      locale={locale}
      footerCalloutKey="solution-traffic"
      hero={content.hero}
      heroHeadingId="qvision-hero-title"
      backToTopLabel={content.backToTop}
      styles={styles}
      scrollLineFirst
      heroImage="/assets/solution-agentq/hero.webp"
      heroVideo={heroVideos.qvision}
    >
      <SolutionSection
        content={content.intro}
        id="qvision-intro-title"
        className={styles.intro}
        styles={styles}
        preset="intro"
      >
        <SolutionReveal className={styles.introMedia} distance="large">
          <Image
            src="/assets/solution-qvision/intro.webp"
            alt={content.intro.imageAlt}
            width={4096}
            height={2549}
            sizes="(max-width: 900px) calc(100vw - 40px), 1000px"
          />
        </SolutionReveal>
      </SolutionSection>

      <SolutionSection
        content={content.overview}
        id="qvision-overview-title"
        className={styles.overview}
        styles={styles}
        preset="overview"
      >
        <SolutionIconCardGrid
          items={content.overview.items}
          icons={overviewIcons}
          className={styles.overviewGrid}
          iconClassName={styles.overviewIcon}
          iconVariant="tile"
          layout="overview"
        />
      </SolutionSection>

      <SolutionSection
        content={content.features}
        id="qvision-features-title"
        className={styles.features}
        styles={styles}
      >
        <SolutionFeatureList
          items={content.features.items}
          images={FEATURE_IMAGES}
          styles={{
            list: styles.featureList,
            row: styles.featureRow,
            media: styles.featureMedia,
            copy: styles.featureCopy,
          }}
        />
      </SolutionSection>

      <SolutionSection
        content={content.tms}
        id="qvision-tms-title"
        className={styles.tms}
        styles={styles}
      >
        <SolutionStaggeredReveal className={styles.tmsGrid} stepMs={280}>
          <div className={styles.tmsRow}>
            {content.tms.metrics.map(([title, description], index) => (
              <article className={styles.metricCard} key={title}>
                <span>{index + 1}</span>
                <h3>{title}</h3>
                <p>
                  <SolutionLines text={description} />
                </p>
              </article>
            ))}
          </div>
          <div className={styles.tmsRow}>
            {content.tms.services.map(([title, description], index) => (
              <article className={styles.serviceCard} key={title}>
                <span>{index + 1}</span>
                <h3>{title}</h3>
                <p>
                  <SolutionLines text={description} />
                </p>
              </article>
            ))}
          </div>
        </SolutionStaggeredReveal>
      </SolutionSection>

      <SolutionSection
        content={content.incident}
        id="qvision-incident-title"
        className={styles.incident}
        styles={styles}
      >
        <div className={styles.incidentBody}>
          <div className={styles.incidentTags}>
            {content.incident.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <SolutionTextCardGrid
            items={content.incident.items}
            className={styles.incidentGrid}
            stepMs={0}
          />
        </div>
      </SolutionSection>

      <SolutionSection
        content={content.fit}
        id="qvision-fit-title"
        className={styles.fit}
        styles={styles}
      >
        <SolutionTextCardGrid items={content.fit.items} className={styles.fitGrid} stepMs={0} />
      </SolutionSection>
    </SolutionPage>
  );
}
