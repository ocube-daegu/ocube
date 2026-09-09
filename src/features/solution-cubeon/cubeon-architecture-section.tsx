import Image from "@/components/ui/asset-image";
import { SolutionScrollProgress, SolutionSectionHeading } from "@/features/solution";
import type { getDictionary } from "@/i18n";
import { CubeonModulePreview } from "./cubeon-interactions";
import { CUBEON_MODULE_PREVIEWS } from "./cubeon-module-preview-data";
import styles from "./solution-cubeon-page.module.css";

type ArchitectureContent = ReturnType<typeof getDictionary>["solutionCubeon"]["architecture"];

export function CubeonArchitectureSection({ content }: { content: ArchitectureContent }) {
  return (
    <section
      id="cubeon-architecture"
      className={styles.architecture}
      aria-labelledby="cubeon-architecture-title"
    >
      <div className={styles.architectureGrid}>
        <div className={styles.architectureIntro}>
          <SolutionSectionHeading
            {...content}
            id="cubeon-architecture-title"
            align="left"
            styles={styles}
          />
          <SolutionScrollProgress
            containerId="cubeon-architecture"
            itemSelector="[data-solution-progress-item]"
            count={content.items.length}
            className={styles.architectureProgress}
            activeClassName={styles.progressActive}
            revealItems
          />
        </div>
        <div className={styles.moduleList}>
          {content.items.map((item, index) => (
            <article key={item.title} className={styles.moduleCard} data-solution-progress-item>
              <header>
                <div>
                  <Image src="/assets/solution/icon-system.png" alt="" width={32} height={32} />
                  <h3>{item.title}</h3>
                </div>
                <CubeonModulePreview
                  label={content.view}
                  title={item.title}
                  preview={CUBEON_MODULE_PREVIEWS[index]}
                  imageAlt={content.previewAlts[index]}
                  closeLabel={content.previewClose}
                />
              </header>
              <p>{item.summary}</p>
              <ul>
                {item.points.map((point) => (
                  <ModulePoint key={point} point={point} />
                ))}
              </ul>
              <div className={styles.tags}>
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ModulePoint({ point }: { point: string }) {
  const [label, ...description] = point.split(" — ");

  return (
    <li>
      <strong>{label}</strong>
      {description.length > 0 ? ` — ${description.join(" — ")}` : ""}
    </li>
  );
}
