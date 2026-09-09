import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { SolutionEvcpPage } from "@/features/solution-evcp";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).solutionEvcp;
  return createLocalizedPageMetadata({
    locale,
    slug: "solution-evcp",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/solution-evcp/hero.webp",
  });
}

export default async function LocalizedSolutionEvcpPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <SolutionEvcpPage locale={locale} />;
}
