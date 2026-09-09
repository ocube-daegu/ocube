import Image from "@/components/ui/asset-image";
import type { ReactNode } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { SubpageHero } from "@/components/ui/subpage-hero";
import { EmphasizedText, TextLines } from "@/components/ui/text-lines";
import { CompanyPageFrame, CompanySectionHeading } from "@/features/company";
import { heroVideos } from "@/content/hero-videos";
import { getDictionary, type Locale } from "@/i18n";
import styles from "./about-page.module.css";
import { AboutVision } from "./about-vision";

const valueImages = [
  "/assets/about/value-challenge.webp",
  "/assets/about/value-passion.webp",
  "/assets/about/value-customer.webp",
] as const;

function IdentityDetail({
  label,
  children,
  image,
  imageAlt,
  imageClassName,
}: {
  label: string;
  children: ReactNode;
  image: string;
  imageAlt: string;
  imageClassName: string;
}) {
  return (
    <article className={styles.identityDetail}>
      <h3>{label}</h3>
      <div className={styles.detailContent}>
        <p>{children}</p>
        <figure className={`${styles.identityAsset} ${imageClassName}`}>
          <Image src={image} alt={imageAlt} width={920} height={252} />
        </figure>
      </div>
    </article>
  );
}

export function AboutPage({ locale }: { locale: Locale }) {
  const content = getDictionary(locale).about;

  return (
    <CompanyPageFrame locale={locale} backToTopLabel={content.backToTop} className={styles.page}>
      <SubpageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        description={content.hero.description}
        image="/assets/company/hero.webp"
        video={heroVideos.about}
        imageAlt={content.hero.imageAlt}
        headingId="about-hero-title"
        scrollLabel={content.hero.scroll}
        variant="solution"
        scrollLineFirst
        overlayTone="dark40"
        compactEnglishTitle
        contentPosition="optical"
      />

      <section className={styles.greeting} aria-labelledby="about-greeting-title">
        <ScrollReveal className={styles.greetingGlow} threshold={0.1} rootMargin="0px 0px -8%">
          <Image
            className={styles.greetingGlowImage}
            src="/assets/about/greeting-glow.svg"
            alt=""
            width={2442}
            height={2442}
            aria-hidden="true"
          />
        </ScrollReveal>
        <div className={styles.greetingInner}>
          <CompanySectionHeading
            eyebrow={content.greeting.eyebrow}
            title={content.greeting.title}
            id="about-greeting-title"
          />
          <div className={styles.greetingContent}>
            <figure className={styles.greetingMedia}>
              <Image
                src="/assets/company/hero.webp"
                alt={content.hero.imageAlt}
                fill
                sizes="(max-width: 1100px) calc(100vw - 40px), 500px"
              />
            </figure>
            <div className={styles.greetingCopy}>
              <h3>{content.greeting.lead}</h3>
              <div className={styles.greetingBody}>
                {content.greeting.paragraphs.map((paragraph) => (
                  <p key={paragraph}>
                    <EmphasizedText text={paragraph} emphasis={content.greeting.emphasis} />
                  </p>
                ))}
              </div>
              <div className={styles.signature}>
                <span>{content.greeting.role}</span>
                <Image
                  src="/assets/about/signature.png"
                  alt={content.greeting.signatureAlt}
                  width={124}
                  height={41}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <AboutVision content={content.vision} />

      <section className={styles.values} aria-labelledby="about-values-title">
        <CompanySectionHeading
          eyebrow={content.values.eyebrow}
          title={content.values.title}
          id="about-values-title"
          light
        />
        <ScrollReveal className={styles.valuesGrid} threshold={0.14} rootMargin="0px 0px -7%">
          {content.values.items.map((item, index) => (
            <article key={item.title}>
              <Image
                className={styles.valueBackground}
                src={valueImages[index]}
                alt=""
                fill
                sizes="(max-width: 1100px) calc(100vw - 40px), 407px"
                aria-hidden="true"
              />
              <span className={styles.valueOverlay} aria-hidden="true" />
              <div className={styles.valueCopy}>
                <h3>{item.title}</h3>
                <p>
                  <TextLines text={item.description} />
                </p>
              </div>
            </article>
          ))}
        </ScrollReveal>
      </section>

      <section className={styles.identitySection} aria-labelledby="about-identity-title">
        <CompanySectionHeading
          eyebrow={content.identity.eyebrow}
          title={content.identity.title}
          id="about-identity-title"
        />
        <div className={styles.identityInner}>
          <ScrollReveal className={styles.identityBoard} threshold={0.14} rootMargin="0px 0px -7%">
            <figure>
              <Image
                src="/assets/about/ci-horizontal.png"
                alt={content.identity.horizontalAlt}
                width={340}
                height={103}
              />
            </figure>
            <figure>
              <Image
                src="/assets/about/ci-symbol.png"
                alt={content.identity.symbolAlt}
                width={165}
                height={165}
              />
            </figure>
          </ScrollReveal>

          <article className={styles.identityLead}>
            <h3>{content.identity.items.identity.label}</h3>
            <p>
              <strong>{content.identity.items.identity.emphasis}</strong>
              <TextLines text={content.identity.items.identity.description} />
            </p>
          </article>

          <IdentityDetail
            label={content.identity.items.symbolMark.label}
            image="/assets/about/symbol-mark.png"
            imageAlt={content.identity.items.symbolMark.imageAlt}
            imageClassName={styles.symbolAsset}
          >
            <TextLines text={content.identity.items.symbolMark.description} />
          </IdentityDetail>

          <IdentityDetail
            label={content.identity.items.logoType.label}
            image="/assets/about/logo-type.png"
            imageAlt={content.identity.items.logoType.imageAlt}
            imageClassName={styles.logoTypeAsset}
          >
            <TextLines text={content.identity.items.logoType.description} />
          </IdentityDetail>

          <IdentityDetail
            label={content.identity.items.slogan.label}
            image="/assets/about/slogan.png"
            imageAlt={content.identity.items.slogan.imageAlt}
            imageClassName={styles.sloganAsset}
          >
            <TextLines text={content.identity.items.slogan.description} />
          </IdentityDetail>
        </div>
      </section>
    </CompanyPageFrame>
  );
}
