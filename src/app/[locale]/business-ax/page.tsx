import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { BusinessAxPage } from "@/features/business-ax";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};

  const content = getDictionary(locale).businessAx;
  return createLocalizedPageMetadata({
    locale,
    slug: "business-ax",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/og-image.png",
  });
}

export default async function LocalizedBusinessAxPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);

  return <BusinessAxPage locale={locale} />;
}
