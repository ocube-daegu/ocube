import type { CSSProperties } from "react";

type StaggeredRevealStyle = CSSProperties & {
  "--solution-reveal-delay": string;
};

/** Exposes a typed CSS variable used to stagger reveal children without inline magic strings. */
export function getStaggeredRevealStyle(index: number, stepMs: number): StaggeredRevealStyle {
  return { "--solution-reveal-delay": `${index * stepMs}ms` };
}
