import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import { sitePath } from "@/config/site-path";
import { resolveImageAsset } from "@/generated/image-assets";
import { getDictionary, type Locale } from "@/i18n";

type PageContentWithHero = {
  metadataDescription: string;
  hero?: {
    title: string;
    description?: string;
  };
};

/** Uses the visible hero copy for SEO, with a fallback for pages without a standard hero. */
export function getPageMetadataDescription(content: PageContentWithHero) {
  return content.hero?.description ?? content.hero?.title ?? content.metadataDescription;
}

/** Creates site-wide SEO defaults shared by every localized route. */
export function createMetadata(locale: Locale): Metadata {
  const current = getDictionary(locale).metadata;
  return {
    metadataBase: new URL(siteConfig.url),
    applicationName: current.organizationName,
    title: { default: current.title, template: current.template },
    description: current.description,
    keywords: [...current.keywords],
    authors: [{ name: current.organizationName, url: siteConfig.url }],
    creator: current.organizationName,
    publisher: current.organizationName,
    icons: {
      icon: [{ url: "/favicon.png", type: "image/png", sizes: "32x32" }],
      shortcut: "/favicon.png",
    },
    openGraph: {
      type: "website",
      locale: locale === "ko" ? "ko_KR" : "en_US",
      siteName: current.organizationName,
      title: current.title,
      description: current.description,
      url: sitePath(locale, "/index.html"),
      images: [
        {
          url: siteConfig.openGraphImage,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ${current.title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: current.title,
      description: current.description,
      images: [siteConfig.openGraphImage],
    },
  };
}

/** Creates canonical, alternate-language, Open Graph, and Twitter metadata for one page. */
export function createLocalizedPageMetadata({
  locale,
  slug,
  title,
  description,
  image,
  absoluteTitle = false,
}: {
  locale: Locale;
  slug: string;
  title: string;
  description?: string;
  image?: string;
  absoluteTitle?: boolean;
}): Metadata {
  const path = sitePath(locale, `/${slug}.html`);
  const current = getDictionary(locale).metadata;
  const resolvedDescription = description ?? current.description;
  const resolvedImage = resolveImageAsset(image ?? siteConfig.openGraphImage);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: resolvedDescription,
    alternates: {
      canonical: path,
      languages: { ko: sitePath("ko", `/${slug}.html`), en: sitePath("en", `/${slug}.html`) },
    },
    openGraph: {
      type: "website",
      locale: locale === "ko" ? "ko_KR" : "en_US",
      siteName: current.organizationName,
      title,
      description: resolvedDescription,
      url: path,
      images: [resolvedImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: resolvedDescription,
      images: [resolvedImage],
    },
  };
}

export const rootViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07101f",
};
