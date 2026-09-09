import type { ReactNode } from "react";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { classNames } from "@/utils/class-names";
import {
  SolutionSectionHeading,
  SolutionStaggeredReveal,
  type SolutionHeadingContent,
} from "./solution-page";
import sharedStyles from "./solution-page.module.css";
import { SolutionMobileCarousel } from "./solution-mobile-carousel";

type StickyProgressStyles = {
  section: string;
  inner: string;
  lead: string;
  progress: string;
  progressActive: string;
  list: string;
};

/** Composes the shared sticky heading, progress rail, and staggered solution content. */
export function SolutionStickyProgressSection({
  sectionId,
  headingId,
  content,
  count,
  styles,
  headingStyles,
  children,
  stepMs = 100,
}: {
  sectionId: string;
  headingId: string;
  content: SolutionHeadingContent;
  count: number;
  styles: StickyProgressStyles;
  headingStyles: Record<string, string>;
  children: ReactNode;
  stepMs?: number;
}) {
  return (
    <section
      id={sectionId}
      className={classNames(sharedStyles.responsiveProcessSection, styles.section)}
      aria-labelledby={headingId}
    >
      <div className={styles.inner}>
        <div className={styles.lead}>
          <SolutionSectionHeading {...content} id={headingId} styles={headingStyles} align="left" />
          <ScrollProgress
            containerId={sectionId}
            itemSelector="[data-solution-progress-item]"
            count={count}
            className={styles.progress}
            activeClassName={styles.progressActive}
          />
        </div>
        <SolutionMobileCarousel count={count} itemSelector=":scope > [data-solution-progress-item]">
          <SolutionStaggeredReveal
            className={classNames(sharedStyles.responsiveProcessList, styles.list)}
            stepMs={stepMs}
          >
            {children}
          </SolutionStaggeredReveal>
        </SolutionMobileCarousel>
      </div>
    </section>
  );
}
