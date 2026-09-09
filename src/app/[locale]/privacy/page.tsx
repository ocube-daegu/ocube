import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { PrivacyPage } from "@/features/privacy";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).privacy;
  return createLocalizedPageMetadata({
    locale,
    slug: "privacy",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
  });
}

export default async function LocalizedPrivacyPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <PrivacyPage locale={locale} />;
}
