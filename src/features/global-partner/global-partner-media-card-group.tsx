import Image from "@/components/ui/asset-image";
import { TextLines as GlobalPartnerLines } from "@/components/ui/text-lines";
import { GlobalPartnerReveal } from "./global-partner-reveal";

export function GlobalPartnerMediaCardGroup({
  image,
  items,
  className,
  mediaClassName,
  cardsClassName,
}: {
  image: { src: string; alt: string; sizes: string };
  items: ReadonlyArray<readonly [string, string]>;
  className: string;
  mediaClassName: string;
  cardsClassName: string;
}) {
  return (
    <GlobalPartnerReveal className={className} group>
      <div className={mediaClassName}>
        <Image src={image.src} alt={image.alt} fill sizes={image.sizes} />
      </div>
      <div className={cardsClassName}>
        {items.map(([title, description]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>
              <GlobalPartnerLines text={description} />
            </p>
          </article>
        ))}
      </div>
    </GlobalPartnerReveal>
  );
}
