"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { useHorizontalCarousel } from "@/components/ui/use-horizontal-carousel";

/** Selects the business step nearest the configured viewport focus line. */
export function BusinessStepProgress({
  count,
  thresholdRatio,
  styles,
}: {
  count: number;
  thresholdRatio: number;
  styles: Record<string, string>;
}) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const steps = Array.from(document.querySelectorAll<HTMLElement>("[data-business-step]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = window.innerHeight * thresholdRatio;
      let current = 0;
      steps.forEach((step, index) => {
        if (step.getBoundingClientRect().top <= threshold) current = index;
      });
      setActiveStep(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    const timer = window.setTimeout(update, 500);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [thresholdRatio]);

  return (
    <div className={styles.stepProgress} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span key={index} className={index === activeStep ? styles.progressActive : undefined} />
      ))}
    </div>
  );
}

/** Keeps touch scrolling and the mobile carousel indicator in sync. */
export function BusinessStepCarousel({
  children,
  count,
  styles,
}: {
  children: ReactNode;
  count: number;
  styles: Record<string, string>;
}) {
  const { rootRef: trackRef, scrollProgress } = useHorizontalCarousel({
    itemSelector: "[data-business-step]",
  });
  const indicatorProgress = count > 0 ? (1 + scrollProgress * (count - 1)) / count : 0;

  return (
    <div className={styles.stepCarousel}>
      <div
        ref={trackRef}
        className={styles.stepList}
        data-business-carousel
        role="list"
        tabIndex={0}
      >
        {children}
      </div>
      <div
        className={styles.carouselIndicators}
        data-business-carousel-indicators
        data-progress={indicatorProgress}
        aria-hidden="true"
      >
        <span
          className={styles.carouselProgress}
          style={{ transform: `scaleX(${indicatorProgress})` }}
        />
      </div>
    </div>
  );
}

/** Reveals project cards in sequence after the shared grid enters the viewport. */
export function BusinessProjectGrid({
  children,
  reveal,
  styles,
}: {
  children: ReactNode;
  reveal: boolean;
  styles: Record<string, string>;
}) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!reveal) return;
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>("[data-business-project]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cards.forEach((card) => {
        card.dataset.revealed = "true";
      });
      return;
    }

    grid.dataset.revealReady = "true";
    const timers: number[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        cards.forEach((card, index) => {
          timers.push(
            window.setTimeout(() => {
              card.dataset.revealed = "true";
            }, index * 160),
          );
        });
        observer.disconnect();
      },
      { threshold: 0.16, rootMargin: "0px 0px -8%" },
    );

    observer.observe(grid);
    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [reveal]);

  return (
    <div ref={gridRef} className={styles.projectGrid}>
      {children}
    </div>
  );
}
