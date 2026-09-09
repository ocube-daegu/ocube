import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { LicenseProtopiePage } from "@/features/license-protopie";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).licenseProtopie;
  return createLocalizedPageMetadata({
    locale,
    slug: "license-protopie",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/global-partners/hero.webp",
  });
}

export default async function LocalizedLicenseProtopiePage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <LicenseProtopiePage locale={locale} />;
}
