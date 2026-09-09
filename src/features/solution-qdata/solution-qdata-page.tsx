import Image from "@/components/ui/asset-image";
import { heroVideos } from "@/content/hero-videos";
import {
  SOLUTION_DASHBOARD_SIZES,
  SolutionDetailList,
  SolutionIconCardGrid,
  SolutionDashboard,
  SolutionLines,
  SolutionMobileCarousel,
  SolutionPage,
  SolutionReveal,
  SolutionSection,
  SolutionStaggeredReveal,
} from "@/features/solution";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./solution-qdata-page.module.css";

const featureImages = [
  "/assets/solution-qdata/feature-processing.webp",
  "/assets/solution-qdata/feature-chunking.webp",
  "/assets/solution-qdata/feature-embedding.webp",
  "/assets/solution-qdata/feature-recovery.webp",
  "/assets/solution-qdata/feature-access.webp",
] as const;

const overviewIcons = [
  "/assets/solution-qdata/overview-connect.png",
  "/assets/solution-qdata/overview-standardize.png",
  "/assets/solution-qdata/overview-ready.png",
  "/assets/solution-qdata/overview-service.png",
] as const;

const fitIcons = [
  "/assets/solution-qdata/fit-data-readiness.png",
  "/assets/solution-qdata/fit-network-link.png",
  "/assets/solution-qdata/fit-secure-network.png",
  "/assets/solution-qdata/fit-document-search.png",
] as const;

const standardIcons = [
  "/assets/solution-qdata/fit-icon-data.png",
  "/assets/solution-qdata/standard-governance.svg",
  "/assets/solution/icon-system.png",
  "/assets/solution-qdata/standard-interoperability.svg",
  "/assets/solution-qdata/fit-icon-ai.png",
  "/assets/solution-qdata/fit-icon-data.png",
] as const;

export function SolutionQdataPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).solutionQdata;
  const pipelineCards = [
    [content.pipeline.source, styles.sourceCard, false],
    [content.pipeline.core, styles.coreCard, true],
    [content.pipeline.engine, styles.engineCard, false],
    [content.pipeline.outputs, styles.outputsCard, false],
    [content.pipeline.applications, styles.applicationsCard, false],
  ] as const;

  return (
    <SolutionPage
      locale={locale}
      footerCalloutKey="solution-dataq"
      hero={content.hero}
      heroHeadingId="qdata-hero-title"
      backToTopLabel={content.backToTop}
      styles={styles}
      scrollLineFirst
      heroVideo={heroVideos.qdata}
    >
      <SolutionSection
        content={content.intro}
        id="qdata-intro-title"
        className={styles.intro}
        styles={styles}
      >
        <SolutionDashboard
          src="/assets/solution-qdata/dashboard.webp"
          alt={content.intro.dashboardAlt}
          width={1448}
          height={1086}
          sizes={SOLUTION_DASHBOARD_SIZES}
          className={styles.dashboard}
          imageClassName={styles.dashboardImage}
        />
        <SolutionReveal className={styles.introGrid}>
          {content.intro.cards.map(([title, description, emphasis]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>
                {description.split(emphasis).map((part, index, parts) => (
                  <span key={`${title}-${index}`}>
                    {part}
                    {index < parts.length - 1 && <strong>{emphasis}</strong>}
                  </span>
                ))}
              </p>
            </article>
          ))}
        </SolutionReveal>
      </SolutionSection>

      <SolutionSection
        content={content.overview}
        id="qdata-overview-title"
        className={styles.overview}
        styles={styles}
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
        content={content.pipeline}
        id="qdata-pipeline-title"
        className={styles.pipeline}
        styles={styles}
      >
        <SolutionStaggeredReveal className={styles.pipelineGrid} stepMs={100} direction="left">
          {pipelineCards.map(([card, className, emphasized]) => (
            <PipelineCard
              key={card.number}
              content={card}
              className={className}
              emphasized={emphasized}
            />
          ))}
        </SolutionStaggeredReveal>
      </SolutionSection>

      <SolutionSection
        content={content.features}
        id="qdata-features-title"
        className={styles.features}
        styles={styles}
      >
        <SolutionMobileCarousel count={content.features.items.length}>
          <div className={styles.featureList}>
            {content.features.items.map((item, index) => (
              <div className={styles.featureReveal} key={item.title}>
                <article className={index > 2 ? styles.featureReverse : undefined}>
                  <SolutionReveal className={styles.featureImage}>
                    <Image
                      src={featureImages[index]}
                      alt={item.imageAlt}
                      width={1448}
                      height={1086}
                      sizes="(max-width: 900px) calc(100vw - 32px), 633px"
                    />
                  </SolutionReveal>
                  <div className={styles.featureCopy}>
                    <h3>{item.title}</h3>
                    <p className={styles.featureDescription}>
                      <SolutionLines text={item.description} />
                    </p>
                    <SolutionDetailList items={item.details} />
                  </div>
                </article>
              </div>
            ))}
          </div>
        </SolutionMobileCarousel>
      </SolutionSection>

      <SolutionSection
        content={content.standards}
        id="qdata-standards-title"
        className={styles.standards}
        styles={styles}
      >
        <SolutionReveal className={styles.standardsGrid}>
          {content.standards.items.map(([title, description], index) => (
            <article key={title}>
              <div className={styles.standardTitle}>
                <Image src={standardIcons[index]} alt="" width={32} height={32} />
                <h3>{title}</h3>
              </div>
              <p className={styles.standardDescription}>
                <SolutionLines text={description} />
              </p>
            </article>
          ))}
        </SolutionReveal>
      </SolutionSection>

      <SolutionSection
        content={content.fit}
        id="qdata-fit-title"
        className={styles.fit}
        styles={styles}
        inverse
      >
        <SolutionIconCardGrid
          items={content.fit.items}
          icons={fitIcons}
          className={styles.fitGrid}
          iconClassName={styles.fitIcon}
          iconVariant="tile"
          align="start"
        />
      </SolutionSection>
    </SolutionPage>
  );
}

function PipelineCard({
  content,
  className,
  emphasized = false,
}: {
  content: {
    readonly number: string;
    readonly title: string;
    readonly subtitle: string;
    readonly items: readonly (readonly [string, string])[];
    readonly footnote?: string;
  };
  className: string;
  emphasized?: boolean;
}) {
  return (
    <article
      className={`${styles.pipelineCard} ${className} ${emphasized ? styles.emphasized : ""}`}
    >
      <div className={styles.pipelineLead}>
        <header>
          <span>{content.number}</span>
          <h3>{content.title}</h3>
        </header>
        <p className={styles.pipelineSubtitle}>{content.subtitle}</p>
      </div>
      <div className={styles.pipelineItems}>
        {content.items.map(([title, description]) => (
          <div key={title}>
            <h4>{title}</h4>
            <p>{description}</p>
          </div>
        ))}
      </div>
      {content.footnote && <p className={styles.pipelineFootnote}>{content.footnote}</p>}
    </article>
  );
}
