"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

/** Smoothly interpolates each timeline axis toward its scroll-derived progress target. */
export function HistoryTimelineProgress({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const axes = Array.from(timeline.querySelectorAll<HTMLElement>("[data-timeline-axis]"));
    if (!axes.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      axes.forEach((axis) => axis.style.setProperty("--timeline-progress", "100%"));
      return;
    }

    let frame = 0;
    let previousTime = 0;
    const currentProgress = axes.map(() => 0);
    const targetProgress = axes.map(() => 0);

    const measure = () => {
      const threshold = window.innerHeight * 0.62;
      const lineInset = window.matchMedia("(max-width: 640px)").matches ? 48 : 54;

      axes.forEach((axis, index) => {
        const rect = axis.getBoundingClientRect();
        const lineTop = rect.top + lineInset;
        const lineBottom = rect.bottom;
        targetProgress[index] = Math.max(
          0,
          Math.min(1, (threshold - lineTop) / Math.max(1, lineBottom - lineTop)),
        );
      });
    };

    const draw = (time: number) => {
      const elapsed = previousTime ? Math.min(time - previousTime, 64) : 16;
      const easing = 1 - Math.exp(-elapsed / 90);
      let isMoving = false;

      axes.forEach((axis, index) => {
        const difference = targetProgress[index] - currentProgress[index];
        if (Math.abs(difference) > 0.0001) {
          currentProgress[index] += difference * easing;
          isMoving = true;
        } else {
          currentProgress[index] = targetProgress[index];
        }

        axis.style.setProperty(
          "--timeline-progress",
          `${(currentProgress[index] * 100).toFixed(3)}%`,
        );
      });

      previousTime = time;
      if (isMoving) {
        frame = window.requestAnimationFrame(draw);
      } else {
        frame = 0;
        previousTime = 0;
      }
    };

    const schedule = () => {
      measure();
      if (!frame) frame = window.requestAnimationFrame(draw);
    };

    measure();
    axes.forEach((axis, index) => {
      currentProgress[index] = targetProgress[index];
      axis.style.setProperty(
        "--timeline-progress",
        `${(currentProgress[index] * 100).toFixed(3)}%`,
      );
    });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={timelineRef} className={className}>
      {children}
    </div>
  );
}
