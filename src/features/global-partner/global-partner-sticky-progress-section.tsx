import type { ReactNode } from "react";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { GlobalPartnerSectionHeading } from "./global-partner-page";
import { GlobalPartnerReveal } from "./global-partner-reveal";

type StickyProgressStyles = {
  section: string;
  inner: string;
  lead: string;
  progress: string;
  progressActive: string;
  list: string;
};

const GLOBAL_PARTNER_PROGRESS_ITEM = "[data-global-partner-progress-item]";

/** Composes partner headings, scroll progress, and grouped reveal behavior. */
export function GlobalPartnerStickyProgressSection({
  sectionId,
  headingId,
  eyebrow,
  title,
  count,
  styles,
  children,
}: {
  sectionId: string;
  headingId: string;
  eyebrow: string;
  title: string;
  count: number;
  styles: StickyProgressStyles;
  children: ReactNode;
}) {
  return (
    <section id={sectionId} className={styles.section} aria-labelledby={headingId}>
      <div className={styles.inner}>
        <div className={styles.lead}>
          <GlobalPartnerSectionHeading eyebrow={eyebrow} title={title} id={headingId} />
          <ScrollProgress
            containerId={sectionId}
            itemSelector={GLOBAL_PARTNER_PROGRESS_ITEM}
            count={count}
            className={styles.progress}
            activeClassName={styles.progressActive}
          />
        </div>
        <GlobalPartnerReveal className={styles.list} group>
          {children}
        </GlobalPartnerReveal>
      </div>
    </section>
  );
}
