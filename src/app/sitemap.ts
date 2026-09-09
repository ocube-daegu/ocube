import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { sitePath } from "@/config/site-path";
import { locales, type Locale } from "@/i18n";

export const dynamic = "force-static";

type SitemapPage = {
  slug: string;
  priority: Record<Locale, number>;
  changeFrequency?: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
};

const sitemapPages = [
  { slug: "index", priority: { ko: 1, en: 0.9 } },
  { slug: "business-ax", priority: { ko: 0.9, en: 0.8 } },
  { slug: "business-embedded", priority: { ko: 0.9, en: 0.8 } },
  { slug: "business-si", priority: { ko: 0.9, en: 0.8 } },
  { slug: "solution-cubeon", priority: { ko: 0.9, en: 0.8 } },
  { slug: "solution-dataq", priority: { ko: 0.9, en: 0.8 } },
  { slug: "solution-factoryq", priority: { ko: 0.9, en: 0.8 } },
  { slug: "solution-agentq", priority: { ko: 0.9, en: 0.8 } },
  { slug: "solution-qdrive", priority: { ko: 0.9, en: 0.8 } },
  { slug: "solution-evcp", priority: { ko: 0.9, en: 0.8 } },
  { slug: "solution-traffic", priority: { ko: 0.9, en: 0.8 } },
  { slug: "license-qt", priority: { ko: 0.8, en: 0.7 } },
  { slug: "license-telit", priority: { ko: 0.8, en: 0.7 } },
  { slug: "license-toradex", priority: { ko: 0.8, en: 0.7 } },
  { slug: "license-visualon", priority: { ko: 0.8, en: 0.7 } },
  { slug: "license-tuxera", priority: { ko: 0.8, en: 0.7 } },
  { slug: "license-protopie", priority: { ko: 0.8, en: 0.7 } },
  { slug: "company", priority: { ko: 0.8, en: 0.7 } },
  { slug: "about", priority: { ko: 0.8, en: 0.7 } },
  { slug: "references", priority: { ko: 0.8, en: 0.7 } },
  { slug: "location", priority: { ko: 0.8, en: 0.7 } },
  { slug: "contact", priority: { ko: 0.8, en: 0.7 } },
  {
    slug: "privacy",
    priority: { ko: 0.3, en: 0.3 },
    changeFrequency: "yearly",
  },
] satisfies readonly SitemapPage[];

function localizedUrl(locale: Locale, slug: string) {
  return `${siteConfig.url}${sitePath(locale, `/${slug}.html`)}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPages.flatMap(({ slug, priority, changeFrequency }) => {
    const languages = {
      ko: localizedUrl("ko", slug),
      en: localizedUrl("en", slug),
    };

    return locales.map((locale) => ({
      url: languages[locale],
      alternates: { languages },
      priority: priority[locale],
      ...(changeFrequency ? { changeFrequency } : {}),
    }));
  });
}
