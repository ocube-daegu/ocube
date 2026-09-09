"use client";

import type { ReactNode } from "react";
import { useHorizontalCarousel } from "@/components/ui/use-horizontal-carousel";
import styles from "./solution-page.module.css";

/** Adds compact-screen scroll snapping and a position indicator around an existing card list. */
export function SolutionMobileCarousel({
  children,
  count,
  itemSelector = ":scope > *",
}: {
  children: ReactNode;
  count: number;
  itemSelector?: string;
}) {
  const { rootRef, scrollProgress } = useHorizontalCarousel({
    itemSelector,
    trackSelector: ":scope > :first-child",
    trackDataAttribute: "data-solution-carousel-track",
    itemDataAttribute: "data-solution-carousel-item",
    trackTabIndex: 0,
  });
  const indicatorProgress = count > 0 ? (1 + scrollProgress * (count - 1)) / count : 0;

  return (
    <div ref={rootRef} className={styles.mobileCarousel} data-solution-mobile-carousel>
      {children}
      <div
        className={styles.mobileCarouselIndicators}
        data-progress={indicatorProgress}
        aria-hidden="true"
      >
        <span
          className={styles.mobileCarouselProgress}
          style={{ transform: `scaleX(${indicatorProgress})` }}
        />
      </div>
    </div>
  );
}
