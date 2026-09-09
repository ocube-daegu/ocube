import Image from "@/components/ui/asset-image";
import { heroVideos } from "@/content/hero-videos";
import {
  SOLUTION_DASHBOARD_SIZES,
  SolutionDashboard,
  SolutionFeatureList,
  SolutionIconCardGrid,
  SolutionPage,
  SolutionReveal,
  SolutionSection,
  SolutionLines,
  SolutionStaggeredReveal,
} from "@/features/solution";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./solution-qdrive-page.module.css";

const QDRIVE_FEATURE_DIRECTORY = "/assets/solution-qdrive/features";

const FEATURE_IMAGES = [
  { src: `${QDRIVE_FEATURE_DIRECTORY}/feature-fleet-control.webp`, width: 2877, height: 1617 },
  {
    src: `${QDRIVE_FEATURE_DIRECTORY}/feature-vehicle-driver-operations.webp`,
    width: 2560,
    height: 1600,
  },
  {
    src: `${QDRIVE_FEATURE_DIRECTORY}/feature-driver-dashboard.webp`,
    width: 2273,
    height: 1278,
  },
  {
    src: `${QDRIVE_FEATURE_DIRECTORY}/feature-policy-report-agent.webp`,
    width: 1924,
    height: 1424,
  },
  {
    src: `${QDRIVE_FEATURE_DIRECTORY}/feature-driver-safety-coaching.webp`,
    width: 2273,
    height: 1475,
  },
  {
    src: `${QDRIVE_FEATURE_DIRECTORY}/feature-carbon-analysis-validation.webp`,
    width: 2184,
    height: 1574,
  },
] as const;

const FIT_ICONS = [
  "/assets/solution-qdrive/fit-public-transit.png",
  "/assets/solution-qdrive/fit-logistics.png",
  "/assets/solution-qdrive/fit-rental-fleet.png",
  "/assets/solution-qdrive/fit-ev-fleet.png",
] as const;
const OVERVIEW_ICONS = [
  "/assets/solution-qdrive/overview-vehicle-data.png",
  "/assets/solution-qdrive/overview-driving-safety.png",
  "/assets/solution-qdrive/overview-energy-charging.png",
  "/assets/solution-qdrive/overview-carbon-emissions.png",
] as const;

export function SolutionQdrivePage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).solutionQdrive;
  return (
    <SolutionPage
      locale={locale}
      footerCalloutKey="solution-qdrive"
      hero={content.hero}
      heroHeadingId="qdrive-hero-title"
      backToTopLabel={content.backToTop}
      styles={styles}
      scrollLineFirst
      heroImage="/assets/solution-agentq/hero.webp"
      heroVideo={heroVideos.qdrive}
    >
      <SolutionSection
        content={content.intro}
        id="qdrive-intro-title"
        className={styles.intro}
        styles={styles}
        preset="intro"
      >
        <SolutionDashboard
          src="/assets/solution-qdrive/dashboard.webp"
          alt={content.intro.dashboardAlt}
          width={1280}
          height={720}
          sizes={SOLUTION_DASHBOARD_SIZES}
          className={styles.dashboard}
          distance="large"
        />
      </SolutionSection>
      <SolutionSection
        content={content.overview}
        id="qdrive-overview-title"
        className={styles.overview}
        styles={styles}
        preset="overview"
      >
        <SolutionIconCardGrid
          items={content.overview.items}
          icons={OVERVIEW_ICONS}
          className={styles.overviewGrid}
          iconVariant="tile"
          iconClassName={styles.overviewIcon}
          layout="overview"
        />
      </SolutionSection>
      <SolutionSection
        content={content.features}
        id="qdrive-features-title"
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
          reveal="scroll"
        />
      </SolutionSection>
      <SolutionSection
        content={content.standards}
        id="qdrive-standards-title"
        className={styles.standards}
        styles={styles}
      >
        <SolutionReveal className={styles.tableWrap}>
          <table>
            <caption className="sr-only">{content.standards.caption}</caption>
            <colgroup>
              <col className={styles.dataColumn} />
              <col className={styles.analysisColumn} />
              <col className={styles.ruleColumn} />
              <col className={styles.ruleColumn} />
            </colgroup>
            <thead>
              <tr>
                {content.standards.columns.map((column, index) => (
                  <th key={column} className={index === 1 ? styles.highlight : undefined}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {content.standards.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) =>
                    index === 0 ? (
                      <th key={cell} scope="row">
                        {cell}
                      </th>
                    ) : (
                      <td
                        key={cell}
                        className={index === 1 ? styles.highlight : undefined}
                        data-label={content.standards.columns[index]}
                      >
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </SolutionReveal>
      </SolutionSection>
      <SolutionSection
        content={content.impact}
        id="qdrive-impact-title"
        className={styles.impact}
        styles={styles}
        inverse
      >
        <SolutionStaggeredReveal className={styles.impactGrid} stepMs={90}>
          {content.impact.items.map((item) => (
            <article key={item.title}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>
                <SolutionLines text={item.description} />
              </p>
            </article>
          ))}
        </SolutionStaggeredReveal>
      </SolutionSection>
      <SolutionSection
        content={content.fit}
        id="qdrive-fit-title"
        className={styles.fit}
        styles={styles}
      >
        <SolutionReveal className={styles.fitGrid}>
          {content.fit.items.map(([title, body], index) => (
            <article key={title}>
              <span>
                <Image src={FIT_ICONS[index]} alt="" width={56} height={56} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>
                  <SolutionLines text={body} />
                </p>
              </div>
            </article>
          ))}
        </SolutionReveal>
      </SolutionSection>
    </SolutionPage>
  );
}
