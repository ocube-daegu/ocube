export const siteConfig = {
  name: "OCUBE",
  legalName: "OCUBE Co., Ltd.",
  email: "manager@ocube.co.kr",
  phone: "053-313-5333",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ocube.co.kr",
  logo: "/assets/logo.png",
  openGraphImage: "/assets/og-image.png",
} as const;
