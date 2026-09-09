import Link from "next/link";
import { heroVideos } from "@/content/hero-videos";
import {
  SOLUTION_DASHBOARD_SIZES,
  SolutionDashboard,
  SolutionDetailList,
  SolutionIconCardGrid,
  SolutionLines,
  SolutionPage,
  SolutionSection,
  SolutionStickyProgressSection,
  SolutionStaggeredReveal,
  SolutionTextCardGrid,
} from "@/features/solution";
import { sitePath } from "@/config/site-path";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./solution-evcp-page.module.css";

const EVCP_OVERVIEW_ICONS = [
  "/assets/solution-evcp/overview-charger.png",
  "/assets/solution-evcp/overview-ai-anomaly.png",
  "/assets/solution-evcp/overview-payment.png",
  "/assets/solution-evcp/overview-energy.png",
] as const;

const EVCP_FIT_ICONS = [
  "/assets/solution-evcp/fit-new-business.png",
  "/assets/solution-evcp/fit-multi-vendor.png",
  "/assets/solution-evcp/fit-scale-up.png",
  "/assets/solution-evcp/fit-own-brand.png",
] as const;

export function SolutionEvcpPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).solutionEvcp;

  return (
    <SolutionPage
      locale={locale}
      footerCalloutKey="solution-evcp"
      hero={content.hero}
      heroHeadingId="evcp-hero-title"
      backToTopLabel={content.backToTop}
      styles={styles}
      scrollLineFirst
      heroImage="/assets/solution-evcp/hero.webp"
      heroVideo={heroVideos.evcp}
    >
      <SolutionSection
        content={content.intro}
        id="evcp-intro-title"
        className={styles.intro}
        styles={styles}
        preset="intro"
      >
        <SolutionDashboard
          src="/assets/solution-evcp/dashboard.webp"
          alt={content.intro.dashboardAlt}
          width={1672}
          height={941}
          sizes={SOLUTION_DASHBOARD_SIZES}
          className={styles.dashboard}
          distance="large"
        />
      </SolutionSection>

      <SolutionSection
        content={content.overview}
        id="evcp-overview-title"
        className={styles.overview}
        styles={styles}
      >
        <SolutionIconCardGrid
          items={content.overview.items}
          icons={EVCP_OVERVIEW_ICONS}
          className={styles.overviewGrid}
          iconClassName={styles.overviewIcon}
          iconVariant="tile"
          layout="overview"
        />
      </SolutionSection>

      <SolutionStickyProgressSection
        sectionId="evcp-operations"
        headingId="evcp-operations-title"
        content={content.operations}
        count={content.operations.items.length}
        headingStyles={styles}
        styles={{
          section: styles.operations,
          inner: styles.operationsInner,
          lead: styles.operationsLead,
          progress: styles.operationsProgress,
          progressActive: styles.progressActive,
          list: styles.operationsList,
        }}
      >
        {content.operations.items.map((item) => (
          <article key={item.label} data-solution-progress-item>
            <div className={styles.operationCopy}>
              <span>{item.label}</span>
              <h3>{item.title}</h3>
              <p>
                <SolutionLines text={item.description} />
              </p>
            </div>
            <SolutionDetailList items={item.details} />
          </article>
        ))}
      </SolutionStickyProgressSection>

      <SolutionSection
        content={content.architecture}
        id="evcp-architecture-title"
        className={styles.architecture}
        styles={styles}
        inverse
      >
        <SolutionTextCardGrid
          items={content.architecture.items}
          className={styles.architectureGrid}
          simultaneous
        />
      </SolutionSection>

      <section className={styles.reference} aria-labelledby="evcp-reference-title">
        <h2 id="evcp-reference-title">{content.reference.title}</h2>
        <SolutionStaggeredReveal className={styles.referenceGroups} stepMs={280}>
          <div className={styles.statsGrid}>
            {content.reference.stats.map(([value, label]) => (
              <article key={value}>
                <strong>{value}</strong>
                <p>{label}</p>
              </article>
            ))}
          </div>
          <div className={styles.caseGrid}>
            {content.reference.cases.map((item) => (
              <article key={item.title}>
                <span>{item.eyebrow}</span>
                <h3>{item.title}</h3>
                <SolutionDetailList items={item.details} />
              </article>
            ))}
          </div>
        </SolutionStaggeredReveal>
        <Link href={sitePath(locale, "/references.html")} className={styles.referenceLink}>
          {content.reference.linkLabel}
          <span aria-hidden="true">→</span>
        </Link>
      </section>

      <SolutionSection
        content={content.fit}
        id="evcp-fit-title"
        className={styles.fit}
        styles={styles}
      >
        <SolutionIconCardGrid
          items={content.fit.items}
          icons={EVCP_FIT_ICONS}
          className={styles.fitGrid}
          iconClassName={styles.fitIcon}
          iconVariant="tile"
        />
      </SolutionSection>
    </SolutionPage>
  );
}
