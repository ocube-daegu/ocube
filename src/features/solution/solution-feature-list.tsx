import Image from "@/components/ui/asset-image";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { classNames } from "@/utils/class-names";
import { SolutionDetailList, SolutionLines, SolutionReveal } from "./solution-page";
import { SolutionMobileCarousel } from "./solution-mobile-carousel";
import sharedStyles from "./solution-page.module.css";

type SolutionFeatureItem = {
  title: string;
  description: string;
  imageAlt: string;
  details: readonly (readonly [string, string])[];
};

type SolutionFeatureImage = {
  src: string;
  width: number;
  height: number;
};

type SolutionFeatureListStyles = {
  list: string;
  row: string;
  media: string;
  copy: string;
};

export function SolutionFeatureList({
  items,
  images,
  styles,
  reveal = "solution",
  sizes = "(max-width: 900px) calc(100vw - 40px), 633px",
}: {
  items: readonly SolutionFeatureItem[];
  images: readonly SolutionFeatureImage[];
  styles: SolutionFeatureListStyles;
  reveal?: "solution" | "scroll";
  sizes?: string;
}) {
  return (
    <SolutionMobileCarousel count={items.length}>
      <div className={classNames(sharedStyles.responsiveFeatureList, styles.list)}>
        {items.map((item, index) => {
          const image = images[index];

          const content = (
            <>
              <div className={styles.media}>
                <Image
                  src={image.src}
                  alt={item.imageAlt}
                  width={image.width}
                  height={image.height}
                  sizes={sizes}
                />
              </div>
              <div className={styles.copy}>
                <h3>{item.title}</h3>
                <p>
                  <SolutionLines text={item.description} />
                </p>
                <SolutionDetailList items={item.details} />
              </div>
            </>
          );

          return reveal === "scroll" ? (
            <ScrollReveal
              className={classNames(sharedStyles.responsiveFeatureRow, styles.row)}
              key={item.title}
            >
              {content}
            </ScrollReveal>
          ) : (
            <SolutionReveal
              className={classNames(sharedStyles.responsiveFeatureRow, styles.row)}
              key={item.title}
            >
              {content}
            </SolutionReveal>
          );
        })}
      </div>
    </SolutionMobileCarousel>
  );
}
