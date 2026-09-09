import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { LicenseToradexPage } from "@/features/license-toradex";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).licenseToradex;
  return createLocalizedPageMetadata({
    locale,
    slug: "license-toradex",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/global-partners/hero.webp",
  });
}

export default async function LocalizedLicenseToradexPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <LicenseToradexPage locale={locale} />;
}
