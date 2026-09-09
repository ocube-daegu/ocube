import { ScrollReveal } from "@/components/ui/scroll-reveal";
import Image from "@/components/ui/asset-image";
import { heroVideos } from "@/content/hero-videos";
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
import { getDictionary, type Locale } from "@/i18n";
import styles from "./solution-agentq-page.module.css";

const OVERVIEW_ICONS = [
  "/assets/solution-agentq/overview-agent-hub.png",
  "/assets/solution-agentq/overview-orchestration.png",
  "/assets/solution-agentq/overview-evidence-security.png",
  "/assets/solution-agentq/overview-reviewable-output.png",
] as const;

const FIT_ICONS = [
  "/assets/solution-agentq/fit-documents.svg",
  "/assets/solution-agentq/fit-rules.svg",
  "/assets/solution-agentq/fit-data.svg",
  "/assets/solution-agentq/fit-workflow.svg",
  "/assets/solution-agentq/fit-report.svg",
  "/assets/solution-agentq/fit-secure.svg",
] as const;

export function SolutionAgentqPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).solutionAgentq;
  return (
    <SolutionPage
      locale={locale}
      footerCalloutKey="solution-agentq"
      hero={content.hero}
      heroHeadingId="agentq-hero-title"
      backToTopLabel={content.backToTop}
      styles={styles}
      scrollLineFirst
      heroImage="/assets/solution-agentq/hero.webp"
      heroVideo={heroVideos.agentq}
    >
      <SolutionSection
        content={content.intro}
        id="agentq-intro-title"
        className={styles.intro}
        styles={styles}
        preset="intro"
      >
        <SolutionDashboard
          src="/assets/solution-agentq/dashboard.webp"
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
        id="agentq-overview-title"
        className={styles.overview}
        styles={styles}
        preset="overview"
      >
        <SolutionIconCardGrid
          items={content.overview.items}
          icons={OVERVIEW_ICONS}
          cardTone="muted"
          iconVariant="tile"
          iconClassName={styles.overviewIcon}
          layout="overview"
        />
      </SolutionSection>
      <SolutionStickyProgressSection
        sectionId="agentq-architecture"
        headingId="agentq-architecture-title"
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
        content={content.pipeline}
        id="agentq-pipeline-title"
        className={styles.pipeline}
        styles={styles}
      >
        <SolutionStaggeredReveal className={styles.pipelineGrid} stepMs={90}>
          {content.pipeline.steps.map((item, index) => (
            <article key={item.number} className={index === 5 ? styles.pipelineFinal : undefined}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>
                <SolutionLines text={item.description} />
              </p>
            </article>
          ))}
        </SolutionStaggeredReveal>
        <ScrollReveal className={styles.pipelineNotes}>
          {content.pipeline.notes.map(([title, body]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </ScrollReveal>
      </SolutionSection>
      <SolutionSection
        content={content.workflows}
        id="agentq-workflows-title"
        className={styles.workflows}
        styles={styles}
      >
        <SolutionReveal className={styles.workflowGrid}>
          {content.workflows.items.map((item) => (
            <article key={item.title}>
              <div className={styles.workflowHead}>
                <span>{item.label}</span>
                <h3>{item.title}</h3>
              </div>
              <p>
                <SolutionLines text={item.description} />
              </p>
            </article>
          ))}
        </SolutionReveal>
      </SolutionSection>
      <SolutionSection
        content={content.fit}
        id="agentq-fit-title"
        className={styles.fit}
        styles={styles}
        inverse
      >
        <SolutionReveal className={styles.fitGrid}>
          {content.fit.items.map(([title, body], index) => (
            <article key={title}>
              <div className={styles.fitCardHead}>
                <span className={styles.fitIcon}>
                  <Image src={FIT_ICONS[index]} alt="" width={32} height={32} />
                </span>
                <h3>
                  <SolutionLines text={title} />
                </h3>
              </div>
              <p>
                <SolutionLines text={body} />
              </p>
            </article>
          ))}
        </SolutionReveal>
      </SolutionSection>
    </SolutionPage>
  );
}
