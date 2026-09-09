import { TextLines as GlobalPartnerLines } from "@/components/ui/text-lines";
import { GlobalPartnerReveal } from "./global-partner-reveal";

function TextCards({ items }: { items: ReadonlyArray<readonly [string, string]> }) {
  return items.map(([title, description]) => (
    <article key={title}>
      <h3>{title}</h3>
      <p>
        <GlobalPartnerLines text={description} />
      </p>
    </article>
  ));
}

export function GlobalPartnerTextCardGrid({
  items,
  className,
  reveal = true,
}: {
  items: ReadonlyArray<readonly [string, string]>;
  className: string;
  reveal?: boolean;
}) {
  if (!reveal) {
    return (
      <div className={className}>
        <TextCards items={items} />
      </div>
    );
  }

  return (
    <GlobalPartnerReveal className={className} group>
      <TextCards items={items} />
    </GlobalPartnerReveal>
  );
}
