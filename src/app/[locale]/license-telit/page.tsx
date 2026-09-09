import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { LicenseTelitPage } from "@/features/license-telit";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).licenseTelit;
  return createLocalizedPageMetadata({
    locale,
    slug: "license-telit",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/global-partners/hero.webp",
  });
}

export default async function LocalizedLicenseTelitPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <LicenseTelitPage locale={locale} />;
}
