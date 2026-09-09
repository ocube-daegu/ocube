"use client";

import { useMemo, useState } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import styles from "./references-page.module.css";

type Category = { key: string; label: string };
type ReferenceItem = {
  category: string;
  badge: string;
  title: string;
  description: string;
  client: string;
  sector: string;
};

function CaseTitle({ title }: { title: string }) {
  const separator = " — ";
  const separatorIndex = title.indexOf(separator);
  if (separatorIndex < 0) return title;

  return (
    <>
      <span>{title.slice(0, separatorIndex)} —</span>
      <span>{title.slice(separatorIndex + separator.length)}</span>
    </>
  );
}

export function ReferenceCaseExplorer({
  categories,
  items,
  filterLabel,
  clientLabel,
  sectorLabel,
  moreLabel,
  emptyMessage,
}: {
  categories: readonly Category[];
  items: readonly ReferenceItem[];
  filterLabel: string;
  clientLabel: string;
  sectorLabel: string;
  moreLabel: string;
  emptyMessage: string;
}) {
  const [selected, setSelected] = useState("all");
  const [expanded, setExpanded] = useState(false);
  const filteredItems = useMemo(
    () => (selected === "all" ? items : items.filter((item) => item.category === selected)),
    [items, selected],
  );
  const visibleItems = selected === "all" && !expanded ? filteredItems.slice(0, 9) : filteredItems;
  const canExpand = selected === "all" && !expanded && filteredItems.length > 9;

  return (
    <div className={styles.explorer}>
      <div className={styles.filters} role="group" aria-label={filterLabel}>
        {categories.map((category) => {
          const active = category.key === selected;
          return (
            <button
              key={category.key}
              type="button"
              className={active ? styles.filterActive : undefined}
              aria-pressed={active}
              onClick={() => {
                setSelected(category.key);
                setExpanded(false);
              }}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {visibleItems.length ? (
        <ScrollReveal className={styles.cardsReveal} threshold={0.12} rootMargin="0px 0px -7%">
          <div
            className={styles.cardsGrid}
            data-card-count={visibleItems.length}
            aria-live="polite"
          >
            {visibleItems.map((item, index) => (
              <article
                className={`${styles.caseCard} ${expanded && selected === "all" && index >= 9 ? styles.caseCardAdded : ""}`}
                key={`${item.category}-${item.title}`}
              >
                <div className={styles.cardCopy}>
                  <div>
                    <span className={styles.badge}>{item.badge}</span>
                    <h3>
                      <CaseTitle title={item.title} />
                    </h3>
                  </div>
                  <p>{item.description}</p>
                </div>
                <dl className={styles.cardMeta}>
                  <div>
                    <dt>{clientLabel}</dt>
                    <dd>{item.client}</dd>
                  </div>
                  <div>
                    <dt>{sectorLabel}</dt>
                    <dd>{item.sector}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </ScrollReveal>
      ) : (
        <p className={styles.empty} role="status">
          {emptyMessage}
        </p>
      )}

      {canExpand && (
        <button className={styles.moreButton} type="button" onClick={() => setExpanded(true)}>
          {moreLabel}
        </button>
      )}
    </div>
  );
}
