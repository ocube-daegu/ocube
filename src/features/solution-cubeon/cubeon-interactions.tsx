"use client";

import Image from "@/components/ui/asset-image";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { CubeonModulePreviewData } from "./cubeon-module-preview-data";
import styles from "./cubeon-module-preview.module.css";

export function CubeonModulePreview({
  label,
  title,
  preview,
  imageAlt,
  closeLabel,
}: {
  label: string;
  title: string;
  preview?: CubeonModulePreviewData;
  imageAlt: string;
  closeLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      window.requestAnimationFrame(() => triggerRef.current?.focus());
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  if (!preview) return <span className={styles.modulePreviewLabel}>{label} →</span>;

  const close = () => {
    setOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={styles.modulePreviewTrigger}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        {label} <span aria-hidden="true">→</span>
      </button>
      {open &&
        createPortal(
          <div
            className={styles.modulePreviewOverlay}
            role="dialog"
            aria-modal="true"
            aria-label={`${title} ${label}`}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <button
              type="button"
              className={styles.modulePreviewClose}
              onClick={close}
              aria-label={closeLabel}
              autoFocus
            >
              <span aria-hidden="true">×</span>
            </button>
            <div
              className={styles.modulePreviewViewport}
              style={
                {
                  "--module-preview-ratio": 1280 / preview.viewportHeight,
                  "--module-preview-aspect": `1280 / ${preview.viewportHeight}`,
                  "--module-preview-image-width": `${preview.imageScale}%`,
                  "--module-preview-image-right": `${preview.imageRight}%`,
                  "--module-preview-image-bottom": `${preview.imageBottom}%`,
                } as CSSProperties
              }
            >
              <Image
                src={preview.src}
                alt={imageAlt}
                width={preview.imageWidth}
                height={preview.imageHeight}
                sizes="(max-width: 900px) calc(100vw - 32px), 1280px"
                className={styles.modulePreviewImage}
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
