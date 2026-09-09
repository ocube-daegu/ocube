"use client";

import { useEffect, useRef, useState } from "react";

type HorizontalCarouselOptions = {
  itemSelector: string;
  trackSelector?: string;
  trackDataAttribute?: string;
  itemDataAttribute?: string;
  trackTabIndex?: number;
};

/** Tracks the horizontally visible item while keeping page-specific markup and styles intact. */
export function useHorizontalCarousel<T extends HTMLElement = HTMLDivElement>({
  itemSelector,
  trackSelector,
  trackDataAttribute,
  itemDataAttribute,
  trackTabIndex,
}: HorizontalCarouselOptions) {
  const rootRef = useRef<T>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackSelector ? root?.querySelector<HTMLElement>(trackSelector) : root;
    if (!track) return;

    if (trackDataAttribute) track.setAttribute(trackDataAttribute, "");
    if (trackTabIndex !== undefined) track.tabIndex = trackTabIndex;

    const items = () => Array.from(track.querySelectorAll<HTMLElement>(itemSelector));
    if (itemDataAttribute) {
      items().forEach((item) => item.setAttribute(itemDataAttribute, ""));
    }

    let frame = 0;
    const itemLeft = (item: HTMLElement) =>
      item.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    const update = () => {
      frame = 0;
      const cards = items().sort((left, right) => itemLeft(left) - itemLeft(right));
      if (!cards.length) {
        setActiveIndex(0);
        setScrollProgress(0);
        return;
      }

      const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
      const nextProgress =
        maxScrollLeft === 0 ? 1 : Math.min(1, Math.max(0, track.scrollLeft / maxScrollLeft));

      const current = cards.reduce(
        (nearest, item, index) =>
          Math.abs(itemLeft(item) - track.scrollLeft) <
          Math.abs(itemLeft(cards[nearest]) - track.scrollLeft)
            ? index
            : nearest,
        0,
      );
      setActiveIndex(current);
      setScrollProgress(nextProgress);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    const resizeObserver =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    resizeObserver?.observe(track);
    items().forEach((item) => resizeObserver?.observe(item));
    track.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      resizeObserver?.disconnect();
      track.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [itemDataAttribute, itemSelector, trackDataAttribute, trackSelector, trackTabIndex]);

  return { activeIndex, rootRef, scrollProgress };
}
