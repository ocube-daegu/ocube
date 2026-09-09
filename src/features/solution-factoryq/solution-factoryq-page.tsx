import {
  SOLUTION_DASHBOARD_SIZES,
  SolutionDashboard,
  SolutionDetailList,
  SolutionIconCardGrid,
  SolutionLines,
  SolutionPage,
  SolutionReveal,
  SolutionSection,
  SolutionStickyProgressSection,
  SolutionStaggeredReveal,
} from "@/features/solution";
import { heroVideos } from "@/content/hero-videos";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./solution-factoryq-page.module.css";

const overviewIcons = [
  "/assets/solution-factoryq/overview-data-integration.png",
  "/assets/solution-factoryq/overview-anomaly-detection.png",
  "/assets/solution-factoryq/overview-predictive-quality.png",
  "/assets/solution-factoryq/overview-production-energy.png",
] as const;

const fitIcons = [
  "/assets/solution-factoryq/fit-threshold-line.png",
  "/assets/solution-factoryq/fit-expert-process.png",
  "/assets/solution-factoryq/fit-continuous-line.png",
  "/assets/solution-factoryq/fit-energy-intensive.png",
] as const;

export function SolutionFactoryqPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).solutionFactoryq;

  return (
    <SolutionPage
      locale={locale}
      footerCalloutKey="solution-factoryq"
      hero={content.hero}
      heroHeadingId="factoryq-hero-title"
      backToTopLabel={content.backToTop}
      styles={styles}
      scrollLineFirst
      heroVideo={heroVideos.qfactory}
    >
      <SolutionSection
        content={content.intro}
        id="factoryq-intro-title"
        className={styles.intro}
        styles={styles}
        preset="intro"
      >
        <SolutionDashboard
          src="/assets/solution-factoryq/dashboard.webp"
          alt={content.intro.dashboardAlt}
          width={1280}
          height={735}
          sizes={SOLUTION_DASHBOARD_SIZES}
          className={styles.dashboard}
          frameIncluded
          distance="large"
        />
      </SolutionSection>

      <SolutionSection
        content={content.overview}
        id="factoryq-overview-title"
        className={styles.overview}
        styles={styles}
        preset="overview"
      >
        <SolutionIconCardGrid
          items={content.overview.items}
          icons={overviewIcons}
          iconVariant="tile"
          iconClassName={styles.overviewIcon}
          layout="overview"
        />
      </SolutionSection>

      <SolutionSection
        content={content.applications}
        id="factoryq-applications-title"
        className={styles.applications}
        styles={styles}
      >
        <SolutionReveal className={styles.applicationNote}>
          <strong>{content.applications.noteTitle}</strong>
          <span>{content.applications.note}</span>
        </SolutionReveal>
        <SolutionStaggeredReveal className={styles.applicationGrid} stepMs={100} direction="left">
          {content.applications.items.map((item) => (
            <article key={item.number}>
              <div className={styles.applicationLead}>
                <header>
                  <span>{Number.parseInt(item.number, 10)}</span>
                  <h3>{item.title}</h3>
                </header>
                <p>{item.description}</p>
              </div>
              <SolutionDetailList items={item.details} />
            </article>
          ))}
        </SolutionStaggeredReveal>
      </SolutionSection>

      <SolutionStickyProgressSection
        sectionId="factoryq-architecture"
        headingId="factoryq-architecture-title"
        content={content.architecture}
        count={content.architecture.items.length}
        headingStyles={styles}
        styles={{
          section: styles.architecture,
          inner: styles.architectureInner,
          lead: styles.architectureLead,
          progress: styles.architectureProgress,
          progressActive: styles.progressActive,
          list: styles.moduleList,
        }}
      >
        {content.architecture.items.map((item) => (
          <article key={item.label} data-solution-progress-item>
            <div className={styles.moduleCopy}>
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
        content={content.comparison}
        id="factoryq-comparison-title"
        className={styles.comparison}
        styles={styles}
      >
        <SolutionReveal className={styles.comparisonTableWrap}>
          <table>
            <caption className="sr-only">{content.comparison.caption}</caption>
            <thead>
              <tr>
                {content.comparison.columns.map((column, index) => (
                  <th key={column} className={index === 2 ? styles.recommended : undefined}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {content.comparison.rows.map((row) => (
                <tr key={row[0]}>
                  <th scope="row">{row[0]}</th>
                  <td data-label={content.comparison.columns[1]}>{row[1]}</td>
                  <td className={styles.recommended} data-label={content.comparison.columns[2]}>
                    {row[2]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </SolutionReveal>
      </SolutionSection>

      <SolutionSection
        content={content.fit}
        id="factoryq-fit-title"
        className={styles.fit}
        styles={styles}
        inverse
      >
        <SolutionIconCardGrid
          items={content.fit.items}
          icons={fitIcons}
          className={styles.fitGrid}
          iconVariant="tile"
          iconClassName={styles.fitIcon}
        />
      </SolutionSection>
    </SolutionPage>
  );
}
