export const contact = {
  metadataTitle: "Contact — OCUBE",
  metadataDescription:
    "Get in touch with OCUBE about industrial AI, embedded software, systems integration and engineering support. Phone +82-53-313-5333, manager@ocube.co.kr.",
  hero: {
    eyebrow: "CONTACT",
    title: "Tell us the problem you are trying to solve",
    description:
      "An engineer reads every enquiry personally and gets back to you —\nwhether you need a first consultation, a technical answer or a licence quote.",
    imageAlt: "A modern office building with a glass facade",
    scroll: "SCROLL",
  },
  inquiry: {
    eyebrow: "Inquiry",
    title: "Tell us about your project",
    note: "Please leave your enquiry and our engineering team will get back to you at the email address provided.",
    typeLabel: "What is it about",
    types: [
      {
        id: "ai_project",
        label: "AI project",
      },
      {
        id: "embedded",
        label: "Embedded software · automotive electronics · devices",
      },
      { id: "si", label: "Systems integration" },
      {
        id: "license",
        label: "Products and licensing (Qt, Toradex, VisualOn, ProtoPie, Tuxera)",
      },
      { id: "etc", label: "Something else" },
    ],
    nameLabel: "Name / company",
    namePlaceholder: "Your name / your company",
    emailLabel: "Email for our reply",
    emailPlaceholder: "name@company.com",
    messageLabel: "Your message",
    messagePlaceholder: "Tell us where things stand and what you are trying to solve.",
    consentRequired: "(Required)",
    consent:
      "I agree to my personal data being collected and used so that this enquiry can be answered. It will be used only to reply and to discuss the enquiry, and will be kept and deleted in line with the privacy policy.",
    privacyLink: "Read the full privacy policy ↗",
    submit: "Submit Inquiry",
    sending: "Sending...",
    sent: "Your enquiry has been successfully submitted. We will get back to you shortly.",
    error:
      "An error occurred while sending your enquiry. Please try again later or contact manager@ocube.co.kr.",
  },
  direct: {
    eyebrow: "Direct",
    title: "Contact us directly",
    items: [
      { title: "Email", value: "manager@ocube.co.kr", href: "mailto:manager@ocube.co.kr" },
      {
        title: "Main line",
        value: "+82-53-313-5333 (Daegu) · +82-70-4010-5704 (Seoul)",
        href: "tel:+82533135333",
      },
      { title: "Offices", value: "Seoul · Anyang · Daegu" },
    ],
  },
  backToTop: "Back to top",
} as const;
