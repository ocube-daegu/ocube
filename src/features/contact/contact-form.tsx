"use client";

import { useState } from "react";
import type { Locale } from "@/i18n";
import styles from "./contact-page.module.css";

type InquiryTypeOption = {
  readonly id: string;
  readonly label: string;
};

type ContactFormContent = {
  readonly note: string;
  readonly typeLabel: string;
  readonly types: readonly InquiryTypeOption[];
  readonly nameLabel: string;
  readonly namePlaceholder: string;
  readonly emailLabel: string;
  readonly emailPlaceholder: string;
  readonly messageLabel: string;
  readonly messagePlaceholder: string;
  readonly consentRequired: string;
  readonly consent: string;
  readonly privacyLink: string;
  readonly submit: string;
  readonly sending?: string;
  readonly sent: string;
  readonly error?: string;
};

export function ContactForm({
  locale,
  content,
  privacyHref,
}: {
  locale: Locale;
  content: ContactFormContent;
  privacyHref: string;
}) {
  const [status, setStatus] = useState<{ message: string; isError: boolean } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "").trim();

    const inquiryType = value("inquiryType");
    const selectedType = content.types.find((t) => t.id === inquiryType);
    const inquiryTypeLabel = selectedType ? selectedType.label : inquiryType;
    const name = value("name");
    const email = value("email");
    const message = value("message");
    const privacyConsent = data.get("privacyConsent") === "on";

    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inquiryType,
          inquiryTypeLabel,
          name,
          email,
          message,
          privacyConsent,
        }),
      });

      const result = (await response.json()) as { success?: boolean; error?: string };

      if (response.ok && result.success) {
        setStatus({
          message: content.sent,
          isError: false,
        });
        form.reset();
      } else {
        setStatus({
          message: result.error || content.error || "메일 전송에 실패했습니다.",
          isError: true,
        });
      }
    } catch {
      setStatus({
        message: content.error || "네트워크 오류로 메일 전송에 실패했습니다. 다시 시도해 주세요.",
        isError: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className={styles.form}
      aria-describedby="contact-form-note contact-form-status"
      onSubmit={onSubmit}
      lang={locale}
    >
      <div className={styles.formCard}>
        <p id="contact-form-note" className={styles.formNote}>
          <span aria-hidden="true">※ </span>
          {content.note}
        </p>

        <div className={styles.formFields}>
          <label className={styles.field}>
            <span>{content.typeLabel}</span>
            <select
              name="inquiryType"
              required
              defaultValue={content.types[0]?.id}
              disabled={isSubmitting}
            >
              {content.types.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.label}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.field}>
            <span>{content.nameLabel}</span>
            <input
              name="name"
              type="text"
              autoComplete="name"
              placeholder={content.namePlaceholder}
              required
              disabled={isSubmitting}
            />
          </label>

          <label className={styles.field}>
            <span>{content.emailLabel}</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder={content.emailPlaceholder}
              required
              disabled={isSubmitting}
            />
          </label>

          <label className={styles.field}>
            <span>{content.messageLabel}</span>
            <textarea
              name="message"
              placeholder={content.messagePlaceholder}
              required
              disabled={isSubmitting}
            />
          </label>

          <label className={styles.consent}>
            <input name="privacyConsent" type="checkbox" required disabled={isSubmitting} />
            <span>
              <strong>{content.consentRequired}</strong> {content.consent}
            </span>
          </label>

          <a
            className={styles.privacyLink}
            href={privacyHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {content.privacyLink}
          </a>
        </div>
      </div>

      <button
        className={styles.submit}
        type="submit"
        disabled={isSubmitting}
        style={isSubmitting ? { opacity: 0.7, cursor: "not-allowed" } : undefined}
      >
        {isSubmitting ? content.sending || "전송 중..." : content.submit}
      </button>
      <p
        id="contact-form-status"
        className={styles.formStatus}
        role="status"
        aria-live="polite"
        style={status?.isError ? { color: "#dc2626" } : undefined}
      >
        {status?.message || ""}
      </p>
    </form>
  );
}
