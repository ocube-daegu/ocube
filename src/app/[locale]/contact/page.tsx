import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { ContactPage } from "@/features/contact";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).contact;
  return createLocalizedPageMetadata({
    locale,
    slug: "contact",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
  });
}

export default async function LocalizedContactPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <ContactPage locale={locale} />;
}
