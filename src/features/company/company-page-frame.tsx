import type { ReactNode } from "react";
import { SitePageFrame } from "@/components/layout/site-page-frame";
import type { Locale } from "@/i18n";
import styles from "./company-shared.module.css";

export function CompanyPageFrame({
  locale,
  children,
  backToTopLabel,
  className = "",
}: {
  locale: Locale;
  children: ReactNode;
  backToTopLabel: string;
  className?: string;
}) {
  return (
    <SitePageFrame
      locale={locale}
      backToTopLabel={backToTopLabel}
      backToTopThreshold={0.8}
      className={`${styles.pageFrame} ${className}`}
    >
      {children}
    </SitePageFrame>
  );
}
