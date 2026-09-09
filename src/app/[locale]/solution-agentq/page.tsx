import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { SolutionAgentqPage } from "@/features/solution-agentq";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).solutionAgentq;
  return createLocalizedPageMetadata({
    locale,
    slug: "solution-agentq",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/solution-agentq/hero.webp",
  });
}

export default async function LocalizedSolutionAgentqPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <SolutionAgentqPage locale={locale} />;
}
