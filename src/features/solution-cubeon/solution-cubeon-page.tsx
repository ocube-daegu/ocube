import Image from "@/components/ui/asset-image";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { heroVideos } from "@/content/hero-videos";
import {
  SOLUTION_DASHBOARD_SIZES,
  SolutionDetailList,
  getStaggeredRevealStyle,
  SolutionIconCardGrid,
  SolutionDashboard,
  SolutionLines,
  SolutionMobileCarousel,
  SolutionPage,
  SolutionReveal,
  SolutionSection,
} from "@/features/solution";
import { getDictionary, type Locale } from "@/i18n";
import { CubeonArchitectureSection } from "./cubeon-architecture-section";
import styles from "./solution-cubeon-page.module.css";

const overviewIcons = [
  "/assets/solution-cubeon/overview-connect.png",
  "/assets/solution-cubeon/overview-knowledge.png",
  "/assets/solution-cubeon/overview-model.png",
  "/assets/solution-cubeon/overview-execute.png",
] as const;

const deploymentImages = [
  { src: "/assets/solution-cubeon/deployment-edge.png", width: 182, height: 160 },
  { src: "/assets/solution-cubeon/deployment-on-premise.png", width: 111, height: 97 },
  { src: "/assets/solution-cubeon/deployment-hybrid.png", width: 152, height: 134 },
] as const;

export function SolutionCubeonPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).solutionCubeon;
  const featureItems = content.features.items;

  return (
    <SolutionPage
      locale={locale}
      footerCalloutKey="solution-cubeon"
      hero={content.hero}
      heroHeadingId="cubeon-hero-title"
      backToTopLabel={content.backToTop}
      styles={styles}
      heroVideo={heroVideos.cubeon}
      heroContentPosition="optical"
    >
      <SolutionSection
        content={content.intro}
        id="cubeon-intro-title"
        className={styles.intro}
        styles={styles}
      >
        <SolutionDashboard
          src="/assets/solution-cubeon/dashboard.webp"
          alt={content.intro.dashboardAlt}
          width={1653}
          height={951}
          sizes={SOLUTION_DASHBOARD_SIZES}
          imageClassName={styles.dashboardImage}
          distance="large"
        />
      </SolutionSection>

      <SolutionSection
        content={content.overview}
        id="cubeon-overview-title"
        className={styles.overview}
        styles={styles}
      >
        <SolutionIconCardGrid
          items={content.overview.items}
          icons={overviewIcons}
          className={styles.overviewGrid}
          iconClassName={styles.overviewIcon}
          iconVariant="tile"
          layout={"overview"}
        />
      </SolutionSection>

      <SolutionSection
        content={content.features}
        id="cubeon-features-title"
        className={styles.features}
        styles={styles}
      >
        <SolutionMobileCarousel count={featureItems.length} itemSelector="[data-feature-index]">
          <ScrollReveal className={styles.featureGrid} threshold={0.18} rootMargin="0px 0px -8%">
            {[0, 1].map((columnIndex) => {
              const column = featureItems
                .map((item, index) => ({ item, index }))
                .filter(({ index }) => index % 2 === columnIndex);

              return (
                <div
                  key={columnIndex}
                  className={`${styles.featureColumn} ${columnIndex ? styles.featureColumnOffset : ""}`}
                  data-feature-group={columnIndex === 0 ? "left" : "right"}
                >
                  {column.map(({ item, index }) => (
                    <FeatureCard key={`${index}-${item.title}`} item={item} index={index} />
                  ))}
                </div>
              );
            })}
          </ScrollReveal>
        </SolutionMobileCarousel>
      </SolutionSection>

      <CubeonArchitectureSection content={content.architecture} />

      <CardGridSection
        content={content.structure}
        id="cubeon-structure-title"
        className={styles.structure}
      />

      <SolutionSection
        content={content.levels}
        id="cubeon-levels-title"
        className={styles.levels}
        styles={styles}
      >
        <ScrollReveal className={styles.levelGrid}>
          {content.levels.items.map(([title, description], index) => (
            <article key={title} style={getStaggeredRevealStyle(index, 160)}>
              <b>{index + 1}</b>
              <h3>{title.trim()}</h3>
              <p>{description}</p>
            </article>
          ))}
        </ScrollReveal>
      </SolutionSection>

      <SolutionSection
        content={content.deployment}
        id="cubeon-deployment-title"
        className={styles.deployment}
        styles={styles}
      >
        <ScrollReveal className={styles.deploymentGrid}>
          {content.deployment.items.map(([title, description], index) => {
            const image = deploymentImages[index];

            return (
              <article key={title} style={getStaggeredRevealStyle(index, 160)}>
                <div>
                  <Image src={image.src} alt="" width={image.width} height={image.height} />
                </div>
                <h3>{title}</h3>
                <SolutionLines text={description} />
              </article>
            );
          })}
        </ScrollReveal>
      </SolutionSection>

      <SolutionSection
        content={content.fit}
        id="cubeon-fit-title"
        className={styles.fit}
        styles={styles}
        inverse
      >
        <SolutionIconCardGrid
          items={content.fit.items}
          className={styles.fitGrid}
          revealDistance="large"
        />
      </SolutionSection>
    </SolutionPage>
  );
}

function CardGridSection({
  content,
  id,
  className,
}: {
  content: ReturnType<typeof getDictionary>["solutionCubeon"]["structure"];
  id: string;
  className: string;
}) {
  return (
    <SolutionSection content={content} id={id} className={className} styles={styles}>
      <SolutionReveal className={styles.structureGrid} distance="large">
        {content.items.map(([eyebrow, title, description]) => (
          <article key={title}>
            <p>{eyebrow}</p>
            <h3>{title}</h3>
            <SolutionLines text={description} />
          </article>
        ))}
      </SolutionReveal>
    </SolutionSection>
  );
}

function FeatureCard({
  item,
  index,
}: {
  item: ReturnType<typeof getDictionary>["solutionCubeon"]["features"]["items"][number];
  index: number;
}) {
  return (
    <article className={styles.featureCard} data-feature-index={index}>
      <span className={styles.featureLabel}>{item.label}</span>
      <h3>{item.title}</h3>
      <FeatureDescription text={item.description} />
      <SolutionDetailList items={item.details} />
    </article>
  );
}

function FeatureDescription({ text }: { text: string }) {
  const isSingleLine = !text.includes("\n");

  return (
    <p className={styles.featureDescription}>
      {isSingleLine && <br className={styles.featureDescriptionSpacer} aria-hidden="true" />}
      <SolutionLines text={text} />
    </p>
  );
}
