import { Children, cloneElement, isValidElement } from "react";
import type { CSSProperties, ReactNode } from "react";
import Image from "@/components/ui/asset-image";
import { SitePageFrame } from "@/components/layout/site-page-frame";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { SubpageHero } from "@/components/ui/subpage-hero";
import type { FooterCalloutKey, Locale } from "@/i18n";
import { classNames } from "@/utils/class-names";
import { getStaggeredRevealStyle } from "./solution-motion";
import sharedStyles from "./solution-page.module.css";

export type SolutionHeadingContent = {
  eyebrow: string;
  title: string;
  description?: string;
};

type SolutionHeroContent = SolutionHeadingContent & {
  scroll: string;
};

export function SolutionPage({
  locale,
  footerCalloutKey,
  hero,
  heroHeadingId,
  backToTopLabel,
  styles,
  children,
  scrollLineFirst = false,
  heroImage = "/assets/solution/hero.webp",
  heroVideo,
  heroContentPosition = "center",
}: {
  locale: Locale;
  footerCalloutKey: FooterCalloutKey;
  hero: SolutionHeroContent;
  heroHeadingId: string;
  backToTopLabel: string;
  styles: Record<string, string>;
  children: ReactNode;
  scrollLineFirst?: boolean;
  heroImage?: string;
  heroVideo: string;
  heroContentPosition?: "center" | "optical";
}) {
  return (
    <SitePageFrame
      locale={locale}
      footerCalloutKey={footerCalloutKey}
      backToTopLabel={backToTopLabel}
      mainClassName={classNames(sharedStyles.page, styles.page)}
    >
      <SubpageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        image={heroImage}
        video={heroVideo}
        headingId={heroHeadingId}
        scrollLabel={hero.scroll}
        variant="solution"
        scrollLineFirst={scrollLineFirst}
        contentPosition={heroContentPosition}
      />
      {children}
    </SitePageFrame>
  );
}

export function SolutionSection({
  content,
  id,
  className,
  styles,
  children,
  align = "center",
  inverse = false,
  preset,
}: {
  content: SolutionHeadingContent;
  id: string;
  className: string;
  styles: Record<string, string>;
  children: ReactNode;
  align?: "center" | "left";
  inverse?: boolean;
  preset?: "intro" | "overview";
}) {
  return (
    <section
      className={classNames(
        sharedStyles.section,
        preset === "intro" && sharedStyles.sectionIntro,
        preset === "overview" && sharedStyles.sectionOverview,
        className,
      )}
      aria-labelledby={id}
    >
      <SolutionSectionHeading
        {...content}
        id={id}
        align={align}
        inverse={inverse}
        styles={styles}
      />
      {children}
    </section>
  );
}

export function SolutionSectionHeading({
  eyebrow,
  title,
  description,
  id,
  styles,
  align = "center",
  inverse = false,
}: SolutionHeadingContent & {
  id: string;
  styles: Record<string, string>;
  align?: "center" | "left";
  inverse?: boolean;
}) {
  return (
    <header
      className={classNames(
        sharedStyles.sectionHeading,
        styles.sectionHeading,
        align === "left" && sharedStyles.sectionHeadingLeft,
        align === "left" && styles.sectionHeadingLeft,
        inverse && sharedStyles.sectionHeadingInverse,
      )}
    >
      <p>{eyebrow}</p>
      <h2 id={id}>
        <SolutionLines text={title} className={styles.headingLine} />
      </h2>
      {description && (
        <div className={classNames(sharedStyles.headingDescription, styles.headingDescription)}>
          <SolutionLines text={description} />
        </div>
      )}
    </header>
  );
}

export function SolutionReveal({
  children,
  className,
  distance = "default",
}: {
  children: ReactNode;
  className: string;
  distance?: "default" | "large";
}) {
  return (
    <ScrollReveal
      className={classNames(
        sharedStyles.revealUp,
        distance === "large" && sharedStyles.revealUpLarge,
        className,
      )}
    >
      {children}
    </ScrollReveal>
  );
}

export function SolutionStaggeredReveal({
  className,
  children,
  stepMs = 120,
  direction = "up",
  distance = "default",
  threshold,
  rootMargin,
}: {
  className: string;
  children: ReactNode;
  stepMs?: number;
  direction?: "up" | "left";
  distance?: "default" | "compact";
  threshold?: number;
  rootMargin?: string;
}) {
  const staggeredChildren = Children.map(children, (child, index) => {
    if (!isValidElement<{ style?: CSSProperties }>(child)) return child;

    return cloneElement(child, {
      style: {
        ...child.props.style,
        ...getStaggeredRevealStyle(index, stepMs),
      },
    });
  });

  return (
    <ScrollReveal
      className={classNames(
        sharedStyles.staggeredReveal,
        direction === "left" && sharedStyles.staggeredRevealLeft,
        distance === "compact" && sharedStyles.staggeredRevealCompact,
        className,
      )}
      threshold={threshold}
      rootMargin={rootMargin}
    >
      {staggeredChildren}
    </ScrollReveal>
  );
}

export function SolutionDashboard({
  src,
  alt,
  width,
  height,
  sizes,
  className,
  imageClassName,
  frameIncluded = false,
  distance = "default",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  imageClassName?: string;
  frameIncluded?: boolean;
  distance?: "default" | "large";
}) {
  return (
    <SolutionReveal
      className={classNames(
        sharedStyles.solutionDashboard,
        frameIncluded && sharedStyles.solutionDashboardFrameIncluded,
        className,
      )}
      distance={distance}
    >
      <Image
        className={classNames(sharedStyles.solutionDashboardImage, imageClassName)}
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
      />
    </SolutionReveal>
  );
}

export function SolutionIconCardGrid({
  items,
  icons,
  className,
  iconClassName,
  iconVariant = "plain",
  cardTone = "default",
  layout = "default",
  align = "center",
  revealDistance = "default",
}: {
  items: readonly (readonly [string, string])[];
  icons?: readonly string[];
  className?: string;
  iconClassName?: string;
  iconVariant?: SolutionIconVariant | readonly SolutionIconVariant[];
  cardTone?: "default" | "muted";
  layout?: "default" | "overview";
  align?: "center" | "start";
  revealDistance?: "default" | "large";
}) {
  return (
    <SolutionReveal
      className={classNames(
        sharedStyles.iconCardGrid,
        layout === "overview" && sharedStyles.iconCardGridOverview,
        className,
      )}
      distance={revealDistance}
    >
      {items.map(([title, description], index) => {
        const resolvedIconVariant =
          typeof iconVariant === "string" ? iconVariant : (iconVariant[index] ?? "plain");
        const iconImageSize =
          resolvedIconVariant === "full-tile" ? 72 : resolvedIconVariant === "tile" ? 56 : 32;
        const icon = icons?.[index];

        return (
          <article
            key={title}
            className={classNames(
              sharedStyles.iconCard,
              cardTone === "muted" && sharedStyles.iconCardMuted,
              align === "start" && sharedStyles.iconCardTop,
            )}
          >
            {icon && (
              <span
                className={classNames(
                  sharedStyles.icon,
                  resolvedIconVariant === "tile" && sharedStyles.iconTile,
                  resolvedIconVariant === "full-tile" && sharedStyles.iconFullTile,
                  iconClassName,
                )}
              >
                <Image
                  src={icon}
                  alt=""
                  width={iconImageSize}
                  height={iconImageSize}
                  style={{ width: iconImageSize, height: iconImageSize }}
                />
              </span>
            )}
            <div>
              <h3>{title}</h3>
              <SolutionLines text={description} />
            </div>
          </article>
        );
      })}
    </SolutionReveal>
  );
}

type SolutionIconVariant = "plain" | "tile" | "full-tile";

export function SolutionLines({ text, className }: { text: string; className?: string }) {
  const lines = text.split("\n");

  return lines.map((line, index) => (
    <span className={classNames(sharedStyles.line, className)} key={`${line}-${index}`}>
      {line || <br aria-hidden="true" />}
      {index < lines.length - 1 ? " " : null}
    </span>
  ));
}

export function SolutionDetailList({
  items,
  className,
}: {
  items: readonly (readonly [string, string])[];
  className?: string;
}) {
  return (
    <dl className={className}>
      {items.map(([term, description], index) => (
        <div key={`${term}-${index}`}>
          {term && <dt>{term}</dt>}
          <dd>{description}</dd>
        </div>
      ))}
    </dl>
  );
}

export function SolutionTextCardGrid({
  items,
  className,
  stepMs = 90,
  simultaneous = false,
}: {
  items: readonly (readonly [string, string])[];
  className: string;
  stepMs?: number;
  simultaneous?: boolean;
}) {
  const content = items.map(([title, description]) => (
    <article key={title}>
      <h3>{title}</h3>
      <p>
        <SolutionLines text={description} />
      </p>
    </article>
  ));

  if (simultaneous || stepMs === 0) {
    return <SolutionReveal className={className}>{content}</SolutionReveal>;
  }

  return (
    <SolutionStaggeredReveal className={className} stepMs={stepMs}>
      {content}
    </SolutionStaggeredReveal>
  );
}
