import type { ReactNode } from "react";
import Image from "@/components/ui/asset-image";
import { SitePageFrame } from "@/components/layout/site-page-frame";
import { SubpageHero } from "@/components/ui/subpage-hero";
import type { FooterCalloutKey, Locale } from "@/i18n";
import { BusinessStepCarousel, BusinessStepProgress } from "./business-interactions";
import { BusinessProjectsSection } from "./business-projects-section";
import sharedStyles from "./business-page.module.css";

type Step = {
  title: string;
  description: string;
  alt: string;
  details: readonly (readonly [string, string])[];
};

type Project = {
  title: string;
  description: string;
  alt: string;
  bullets: readonly string[];
};

type BusinessSharedContent = {
  hero: { eyebrow: string; title: string; scroll: string };
  whatWeDo: { eyebrow: string; title: string; description: string; steps: readonly Step[] };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    more: string;
    items: readonly Project[];
  };
  backToTop: string;
};

type BusinessMedia = {
  hero: string;
  heroVideo: string;
  steps: readonly string[];
  projects: readonly string[];
  checkIcon: string;
  arrowIcon: string;
  rotateFirstProjectImage?: boolean;
};

export function BusinessPage({
  locale,
  footerCalloutKey,
  idPrefix,
  content,
  media,
  styles,
  beforeProcess,
  afterProcess,
  progressThreshold,
  revealProjects = false,
}: {
  locale: Locale;
  footerCalloutKey: FooterCalloutKey;
  idPrefix: string;
  content: BusinessSharedContent;
  media: BusinessMedia;
  styles: Record<string, string>;
  beforeProcess?: ReactNode;
  afterProcess?: ReactNode;
  progressThreshold: number;
  revealProjects?: boolean;
}) {
  const pageStyles = mergeStyles(sharedStyles, styles);
  return (
    <SitePageFrame
      locale={locale}
      footerCalloutKey={footerCalloutKey}
      backToTopLabel={content.backToTop}
      backToTopThreshold={0.7}
      mainClassName={pageStyles.page}
    >
      <SubpageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        image={media.hero}
        video={media.heroVideo}
        headingId={`${idPrefix}-hero-title`}
        scrollLabel={content.hero.scroll}
        variant="business"
      />

      {beforeProcess}

      <section className={pageStyles.whatWeDo} aria-labelledby={`${idPrefix}-what-title`}>
        <div className={pageStyles.whatGrid}>
          <div className={pageStyles.whatIntro}>
            <p className={pageStyles.eyebrow}>{content.whatWeDo.eyebrow}</p>
            <h2 id={`${idPrefix}-what-title`}>{content.whatWeDo.title}</h2>
            <p className={pageStyles.sectionDescription}>
              {content.whatWeDo.description.split("\n").map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>
            <BusinessStepProgress
              count={content.whatWeDo.steps.length}
              thresholdRatio={progressThreshold}
              styles={pageStyles}
            />
          </div>
          <BusinessStepCarousel count={content.whatWeDo.steps.length} styles={pageStyles}>
            {content.whatWeDo.steps.map((step, index) => (
              <article
                key={step.title}
                className={pageStyles.stepCard}
                data-business-step
                role="listitem"
              >
                <div className={pageStyles.stepImage}>
                  <Image
                    src={media.steps[index]}
                    alt={step.alt}
                    width={655}
                    height={370}
                    sizes="(max-width: 900px) calc(100vw - 64px), 655px"
                  />
                </div>
                <div className={pageStyles.stepCopy}>
                  <h3>{step.title}</h3>
                  <p className={pageStyles.stepDescription}>{step.description}</p>
                  <dl className={pageStyles.stepDetails}>
                    {step.details.map(([label, description]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{description}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
          </BusinessStepCarousel>
        </div>
      </section>

      {afterProcess}

      <BusinessProjectsSection
        locale={locale}
        idPrefix={idPrefix}
        content={content.projects}
        projectImages={media.projects}
        checkIcon={media.checkIcon}
        arrowIcon={media.arrowIcon}
        rotateFirstImage={media.rotateFirstProjectImage}
        reveal={revealProjects}
      />
    </SitePageFrame>
  );
}

export function BusinessSectionHeading({
  eyebrow,
  title,
  description,
  id,
  styles,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  id: string;
  styles: Record<string, string>;
}) {
  const headingStyles = mergeStyles(sharedStyles, styles);

  return (
    <header className={headingStyles.sectionHeading}>
      <p className={headingStyles.eyebrow}>{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </header>
  );
}

/** Combines shared and page-variant CSS Module maps without dropping variant-only keys. */
function mergeStyles(base: Record<string, string>, variant: Record<string, string>) {
  const keys = new Set([...Object.keys(base), ...Object.keys(variant)]);

  return Object.fromEntries(
    [...keys].map((key) => [key, [base[key], variant[key]].filter(Boolean).join(" ")]),
  );
}
