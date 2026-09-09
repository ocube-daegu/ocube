import { businessAx } from "./business-ax";
import { businessEmbedded } from "./business-embedded";
import { businessSi } from "./business-si";
import { solutionCubeon } from "./solution-cubeon";
import { solutionFactoryq } from "./solution-factoryq";
import { solutionAgentq } from "./solution-agentq";
import { solutionQdata } from "./solution-qdata";
import { solutionQdrive } from "./solution-qdrive";
import { solutionEvcp } from "./solution-evcp";
import { solutionQvision } from "./solution-qvision";
import { licenseQt } from "./license-qt";
import { licenseTelit } from "./license-telit";
import { licenseToradex } from "./license-toradex";
import { licenseVisualon } from "./license-visualon";
import { licenseTuxera } from "./license-tuxera";
import { licenseProtopie } from "./license-protopie";
import { about } from "./about";
import { history } from "./history";
import { references } from "./references";
import { location } from "./location";
import { privacy } from "./privacy";
import { contact } from "./contact";
import { footerCallouts } from "./footer-callouts";

export const en = {
  metadata: {
    title: "OCUBE — Industrial AI Solutions",
    template: "%s | OCUBE",
    description:
      "OCUBE delivers industrial AI, embedded software, and system integration solutions.",
    organizationName: "OCUBE Co., Ltd.",
    organizationLegalName: "OCUBE Co., Ltd.",
    organizationAlternateName: "오큐브(주)",
    keywords: [
      "OCUBE",
      "industrial AI",
      "industrial software",
      "embedded software",
      "system integration",
      "Qt",
      "QFactory",
      "AgentQ",
      "QData",
    ],
  },
  common: {
    skipToContent: "Skip to content",
    homeLabel: "OCUBE home",
    mainNavigation: "Main navigation",
    mobileNavigation: "Mobile navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    contact: "Contact",
    previousSlide: "Previous slide",
    nextSlide: "Next slide",
    pauseSlides: "Pause automatic rotation",
    playSlides: "Resume automatic rotation",
  },
  navigation: [
    {
      label: "Business",
      links: [
        {
          label: "AX",
          href: "/business-ax.html",
          description: "Transform operations with data and AI",
        },
        {
          label: "Embedded",
          href: "/business-embedded.html",
          description: "Software for vehicles and industrial devices",
        },
        {
          label: "SI",
          href: "/business-si.html",
          description: "Enterprise and public-sector systems",
        },
      ],
    },
    {
      label: "Solution",
      links: [
        {
          label: "Cubeon",
          href: "/solution-cubeon.html",
          description: "Connect AI decisions to execution",
        },
        {
          label: "QData",
          href: "/solution-dataq.html",
          description: "Build AI-ready enterprise data",
        },
        {
          label: "QFactory",
          href: "/solution-factoryq.html",
          description: "Analyze and optimize factory data",
        },
        {
          label: "AgentQ",
          href: "/solution-agentq.html",
          description: "Enterprise search and automation",
        },
        {
          label: "QDrive",
          href: "/solution-qdrive.html",
          description: "AI mobility operations optimization",
        },
        {
          label: "EVCP",
          href: "/solution-evcp.html",
          description: "Intelligent EV charging operations",
        },
        {
          label: "QVision",
          href: "/solution-traffic.html",
          description: "AI video analytics for traffic and safety",
        },
      ],
    },
    {
      label: "Global Partners",
      links: [
        {
          label: "Qt",
          href: "/license-qt.html",
          description: "Cross-platform application development",
        },
        {
          label: "Telit Cinterion",
          href: "/license-telit.html",
          description: "Industrial and automotive connectivity",
        },
        {
          label: "Toradex",
          href: "/license-toradex.html",
          description: "Industrial computer modules",
        },
        {
          label: "VisualOn",
          href: "/license-visualon.html",
          description: "Multimedia playback software",
        },
        {
          label: "Tuxera",
          href: "/license-tuxera.html",
          description: "Reliable storage and file systems",
        },
        {
          label: "ProtoPie",
          href: "/license-protopie.html",
          description: "Code-free UI and UX prototyping",
        },
      ],
    },
    {
      label: "Company",
      links: [
        { label: "About OCUBE", href: "/about.html", description: "Company, vision and identity" },
        { label: "History", href: "/company.html", description: "Our milestones" },
        {
          label: "Use Cases",
          href: "/references.html",
          description: "Industry implementation cases",
        },
        { label: "Locations", href: "/location.html", description: "Our offices" },
      ],
    },
  ],
  home: {
    metadataTitle: "OCUBE | Industrial AI & AX Solutions",
    metadataDescription:
      "OCUBE Co., Ltd. connects enterprise data, workflows, and industrial operations through embedded, SI, and industrial AI solutions.",
    heroLabel: "OCUBE core businesses",
    heroTabsLabel: "Select hero banner",
    slides: [
      {
        key: "AX",
        support: "AX, From Intelligence to Action.",
        title: "We turn scattered business data into intelligence AI can act on.",
      },
      {
        key: "EMBEDDED",
        support: "Embedded, Built for Reliability.",
        title:
          "From mobility to industrial devices, we set the standard for integrated embedded solutions.",
      },
      {
        key: "SI",
        support: "SI, Engineered for Reliability.",
        title: "We turn complex B2B and B2G work into stable systems we keep running.",
      },
      {
        key: "GLOBAL TECH",
        support: "Global Tech, Integrated for Production.",
        title:
          "We match global technology to your product, from licence supply to integration and support.",
      },
    ],
    identity: {
      description:
        "OCUBE brings OPEN collaboration and robust CUBE technology together.\nWe understand each challenge and build production-ready products and systems with AX, embedded, and SI expertise.",
      emphasis: ["OPEN", "CUBE"],
      more: "Learn more",
    },
    business: {
      eyebrow: "BUSINESS",
      title: "Three execution capabilities",
      description:
        "We turn field data and workflows into production-ready products and systems\nthrough AX, embedded, and SI.",
      capabilities: [
        {
          title: "AI Transformation (AX)",
          description:
            "We analyze equipment and workflow data, connecting proof of concept through model training, deployment, and performance management.",
          tags: ["Assessment & PoC", "Implementation", "MLOps"],
        },
        {
          title: "Embedded",
          description:
            "Backed by production experience across seven global automotive groups, we develop and validate software for vehicle electronics and industrial devices.",
          tags: ["Automotive", "Embedded", "ISO 21434 Security"],
        },
        {
          title: "SI",
          description:
            "We analyze, build, migrate, and operate B2B and B2G systems spanning appliance platforms, financial services, and EV charging.",
          tags: ["B2B Services", "Public Systems", "Build & Operate"],
        },
      ],
    },
    partners: {
      eyebrow: "PARTNERS & CLIENTS",
      title: "Clients and technology partners",
      description:
        "The clients we have worked for and the global vendors whose products we supply and support.",
      ariaLabel: "OCUBE partners and clients",
    },
    cases: {
      eyebrow: "BUILD CASES",
      openingTitle: "Projects that met real industry needs and proved themselves in operation",
      panelTitle: "Build cases",
      panelDescription:
        "OCUBE projects built on a precise reading of each industry’s needs, and delivered as software and systems that run reliably in the real operating environment.",
      allCases: "View all cases",
      items: [
        {
          title: "AI Smart Optimizer — Heat-treatment optimization",
          description:
            "Manufacturing AI that detects heat-treatment anomalies and recommends optimal process settings",
          bullets: [
            "Heat-treatment diagnosis and anomaly detection",
            "Thermal mass estimation and process recommendations",
            "Edge Gateway integration",
          ],
        },
        {
          title: "Autonomous paper mill operation with AI-OT",
          description:
            "An autonomous platform connecting equipment, energy, quality, and safety across the paper process",
          bullets: [
            "Process data integration and AI-OT",
            "Energy optimization",
            "Predictive maintenance and MLOps",
          ],
        },
        {
          title: "EV charging platform",
          description:
            "An integrated operations platform connecting chargers, monitoring, membership, and payment",
          bullets: [
            "OCPP charger integration",
            "Maps, monitoring, and payment integration",
            "Membership, operations, and EVCP productisation",
          ],
        },
        {
          title: "CarPlay and Android Auto development and certification for vehicle IVI",
          description:
            "Wired and wireless smartphone integration developed and certified to global OEM specifications",
          bullets: [
            "Wired and wireless CarPlay and Android Auto",
            "Development and certification for multiple global OEMs",
            "Cluster CarPlay Ultra development",
          ],
        },
        {
          title: "Integrated financial SI · Group communications",
          description:
            "Long-term delivery, enhancement, and operation of affiliated financial apps and mobile services",
          bullets: [
            "HCE mobile prepaid card",
            "Communications app for eight affiliates",
            "Financial service operations and enhancement",
          ],
        },
        {
          title: "ThinQ Home AIoT · webOS · Enterprise cloud",
          description:
            "Architecture and delivery for Home AIoT services, webOS apps, and enterprise cloud",
          bullets: ["ThinQ applications", "webOS applications", "Pro:Centric · SuperSign"],
        },
      ],
    },
  },
  businessAx,
  businessEmbedded,
  businessSi,
  solutionCubeon,
  solutionFactoryq,
  solutionAgentq,
  solutionQdata,
  solutionQdrive,
  solutionEvcp,
  solutionQvision,
  licenseQt,
  licenseTelit,
  licenseToradex,
  licenseVisualon,
  licenseTuxera,
  licenseProtopie,
  about,
  history,
  references,
  location,
  privacy,
  contact,
  footer: {
    title: "Tell us the problem you are trying to solve",
    description:
      "An engineer reads every enquiry personally and gets back to you — whether you need a first consultation, a technical answer or a licence quote.",
    callouts: footerCallouts,
    offices: [
      ["SEOUL", "3F, KM Building, 141 Gangseo-ro 56ga-gil, Gangseo-gu, Seoul, Korea"],
      [
        "ANYANG",
        "#710, #722–723, Geumjeong Station SKV1 Center, 142 LS-ro, Dongan-gu, Anyang, Korea",
      ],
      ["DAEGU", "18, Alpha City 1-ro 31-gil, Suseong-gu, Daegu, Korea"],
    ],
    navigation: [
      {
        label: "Business",
        links: [
          { label: "AX", href: "/business-ax.html" },
          { label: "Embedded", href: "/business-embedded.html" },
          { label: "SI", href: "/business-si.html" },
        ],
      },
      {
        label: "Solution",
        links: [
          { label: "Cubeon", href: "/solution-cubeon.html" },
          { label: "QData", href: "/solution-dataq.html" },
          { label: "QFactory", href: "/solution-factoryq.html" },
          { label: "AgentQ", href: "/solution-agentq.html" },
          { label: "QDrive", href: "/solution-qdrive.html" },
          { label: "EVCP", href: "/solution-evcp.html" },
          { label: "QVision", href: "/solution-traffic.html" },
        ],
      },
      {
        label: "Global Partners",
        links: [
          { label: "Qt", href: "/license-qt.html" },
          { label: "Telit Cinterion", href: "/license-telit.html" },
          { label: "Toradex", href: "/license-toradex.html" },
          { label: "VisualOn", href: "/license-visualon.html" },
          { label: "Tuxera", href: "/license-tuxera.html" },
          { label: "ProtoPie", href: "/license-protopie.html" },
        ],
      },
      {
        label: "Company",
        links: [
          { label: "About Ocube", href: "/about.html" },
          { label: "History", href: "/company.html" },
          { label: "Use Cases", href: "/references.html" },
          { label: "Locations", href: "/location.html" },
          { label: "Contact", href: "/contact.html" },
        ],
      },
    ],
    copyright: "Copyright © OCUBE Co., Ltd. All rights reserved.",
    privacyPolicy: "Privacy Policy",
  },
} as const;
