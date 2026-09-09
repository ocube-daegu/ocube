import type { ReactNode } from "react";
import "@/app/globals.css";
import { pretendard } from "@/config/font";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/i18n";

export function RootDocument({ lang, children }: { lang: "ko" | "en"; children: ReactNode }) {
  const { metadata } = getDictionary(lang);
  const organizationId = `${siteConfig.url}/#organization`;
  const websiteId = `${siteConfig.url}/#website`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: metadata.organizationName,
        alternateName: metadata.organizationAlternateName,
        legalName: metadata.organizationLegalName,
        url: siteConfig.url,
        logo: new URL(siteConfig.logo, siteConfig.url).toString(),
        email: siteConfig.email,
        telephone: siteConfig.phone,
        description: metadata.description,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteConfig.url,
        name: metadata.organizationName,
        alternateName: metadata.organizationAlternateName,
        inLanguage: lang === "ko" ? "ko-KR" : "en-US",
        publisher: { "@id": organizationId },
      },
    ],
  };

  return (
    <html lang={lang} data-scroll-behavior="smooth" className={pretendard.variable}>
      <body className={pretendard.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
