import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { BusinessEmbeddedPage } from "@/features/business-embedded";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};

  const content = getDictionary(locale).businessEmbedded;
  return createLocalizedPageMetadata({
    locale,
    slug: "business-embedded",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/og-image.png",
  });
}

export default async function LocalizedBusinessEmbeddedPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <BusinessEmbeddedPage locale={locale} />;
}
