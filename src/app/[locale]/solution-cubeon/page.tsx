import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { SolutionCubeonPage } from "@/features/solution-cubeon";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).solutionCubeon;
  return createLocalizedPageMetadata({
    locale,
    slug: "solution-cubeon",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/solution-cubeon/hero.webp",
  });
}

export default async function LocalizedSolutionCubeonPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <SolutionCubeonPage locale={locale} />;
}
