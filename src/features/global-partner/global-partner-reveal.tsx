import type { ReactNode } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { classNames } from "@/utils/class-names";
import styles from "./global-partner-page.module.css";

export function GlobalPartnerReveal({
  children,
  className,
  group = false,
}: {
  children: ReactNode;
  className?: string;
  group?: boolean;
}) {
  return (
    <ScrollReveal
      className={classNames(styles.reveal, group ? styles.revealGroup : undefined, className)}
      threshold={group ? 0.15 : 0.3}
      rootMargin="0px 0px -8%"
    >
      {children}
    </ScrollReveal>
  );
}
