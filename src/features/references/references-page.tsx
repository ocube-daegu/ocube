import { SubpageHero } from "@/components/ui/subpage-hero";
import { CompanyPageFrame, CompanySectionHeading } from "@/features/company";
import { PartnersSection } from "@/features/home";
import { heroVideos } from "@/content/hero-videos";
import { getDictionary, type Locale } from "@/i18n";
import { ReferenceCaseExplorer } from "./reference-case-explorer";
import styles from "./references-page.module.css";

export function ReferencesPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).references;

  return (
    <CompanyPageFrame locale={locale} backToTopLabel={content.backToTop} className={styles.page}>
      <SubpageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        description={content.hero.description}
        image="/assets/company/hero.webp"
        video={heroVideos.references}
        imageAlt={content.hero.imageAlt}
        headingId="references-hero-title"
        scrollLabel={content.hero.scroll}
        variant="solution"
        scrollLineFirst
        overlayTone="dark40"
        compactEnglishTitle
      />

      <section className={styles.casesSection} aria-labelledby="references-cases-title">
        <div className={styles.casesInner}>
          <div className={styles.headingBlock}>
            <CompanySectionHeading
              eyebrow={content.cases.eyebrow}
              title={content.cases.title}
              id="references-cases-title"
            />
            <p>{content.cases.description}</p>
          </div>
          <ReferenceCaseExplorer
            categories={content.cases.categories}
            items={content.cases.items}
            filterLabel={content.cases.filterLabel}
            clientLabel={content.cases.clientLabel}
            sectorLabel={content.cases.sectorLabel}
            moreLabel={content.cases.more}
            emptyMessage={content.cases.empty}
          />
        </div>
      </section>

      <PartnersSection content={content.partners} />
    </CompanyPageFrame>
  );
}
