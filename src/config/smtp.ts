export type InquiryCategoryId = "embedded" | "si" | "ai_project" | "ai_service" | "license" | "etc";

export const CATEGORY_RECIPIENTS: Record<InquiryCategoryId, readonly string[]> = {
  // Embedded
  embedded: ["heesun.cho@ocube.co.kr", "scbyun@ocube.co.kr", "adola@ocube.co.kr"],

  // SI
  si: [
    "demy2580@ocube.co.kr",
    "daniel.jung@ocube.co.kr",
    "scbyun@ocube.co.kr",
    "adola@ocube.co.kr",
  ],

  // AI
  ai_project: ["demy2580@ocube.co.kr", "scbyun@ocube.co.kr", "adola@ocube.co.kr"],
  ai_service: ["demy2580@ocube.co.kr", "scbyun@ocube.co.kr", "adola@ocube.co.kr"],

  // 제품 및 라이선스
  license: ["joseph@ocube.co.kr", "denny@ocube.co.kr", "scbyun@ocube.co.kr", "adola@ocube.co.kr"],

  // 기타
  etc: ["scbyun@ocube.co.kr", "adola@ocube.co.kr"],
};

export const smtpConfig = {
  host: process.env.SMTP_HOST || "outbound.daouoffice.com",
  port: Number(process.env.SMTP_PORT) || 465,
  secure: process.env.SMTP_SECURE !== "false",
  user: process.env.SMTP_USER || "manager@ocube.co.kr",
  pass: process.env.SMTP_PASS || "",
  from: process.env.SMTP_FROM || '"OCUBE Contact" <manager@ocube.co.kr>',
  defaultRecipients: CATEGORY_RECIPIENTS.etc,
} as const;

export function getRecipientsByInquiryType(inquiryType: string): readonly string[] {
  if (inquiryType in CATEGORY_RECIPIENTS) {
    return CATEGORY_RECIPIENTS[inquiryType as InquiryCategoryId];
  }
  return CATEGORY_RECIPIENTS.etc;
}
