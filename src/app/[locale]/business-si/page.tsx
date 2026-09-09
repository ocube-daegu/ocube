import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { BusinessSiPage } from "@/features/business-si";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};

  const content = getDictionary(locale).businessSi;
  return createLocalizedPageMetadata({
    locale,
    slug: "business-si",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/og-image.png",
  });
}

export default async function LocalizedBusinessSiPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);

  return <BusinessSiPage locale={locale} />;
}
