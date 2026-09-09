export const businessSi = {
  metadataTitle: "SI · System Integration",
  metadataDescription:
    "OCUBE SI — analysing complex B2B and B2G operations and delivering them as stable systems, through design, development, integration testing, cutover and operation.",
  hero: {
    eyebrow: "SI, From Business to Systems.",
    title:
      "We turn customer requirements into stable,\nconnected systems to create more efficient business environments.",
    scroll: "SCROLL",
  },
  whatWeDo: {
    eyebrow: "WHAT WE DO",
    title: "SI · System Integration",
    description:
      "We unite fragmented workflows and data in a single system.\nFrom requirements to launch and operations, we deliver through six stages.",
    steps: [
      {
        title: "Requirements · Business analysis",
        description:
          "We examine workflows and bottlenecks first, then turn functional, performance, and security needs into measurable criteria.",
        alt: "Defining business requirements and system scope",
        details: [
          ["Current-state analysis", "Interviews document workflows, bottlenecks, and exceptions"],
          [
            "Measurable requirements",
            "Functional and non-functional criteria for performance, security, and availability",
          ],
          ["Schedule and risk", "Transparent management through a WBS and milestones"],
        ],
      },
      {
        title: "Architecture · UX design",
        description:
          "We choose a scalable structure for expected traffic and data, then validate real screen flows before development.",
        alt: "Designing system architecture and user flows",
        details: [
          ["Architecture choice", "Monolith or microservices selected for traffic and data scale"],
          ["Early validation", "IA, wireframes, and prototypes confirm flows before development"],
          [
            "Accessible and responsive",
            "KWCAG accessibility and responsive layouts considered from design",
          ],
        ],
      },
      {
        title: "Data · System design",
        description:
          "We define data, APIs, migration, backup, and recovery together to secure consistency and recoverability.",
        alt: "Designing data structures and system integrations",
        details: [
          ["Data standards", "Standardised ERD and data dictionary plus legacy migration strategy"],
          ["Interfaces", "Existing and external integrations documented as API specifications"],
          [
            "Availability",
            "Backup, redundancy, and disaster recovery included in the architecture",
          ],
        ],
      },
      {
        title: "Development · Integration",
        description:
          "Code review, automated testing, and CI/CD manage quality while working releases show progress every cycle.",
        alt: "Developing and integrating business systems",
        details: [
          ["Built-in quality", "Coding standards, reviews, and static analysis applied through CI"],
          ["Automated testing", "Unit and integration tests catch regression defects early"],
          ["Cycle demonstrations", "Working software keeps direction aligned with users"],
        ],
      },
      {
        title: "Quality · Security validation",
        description:
          "Real scenarios validate performance, security, and user acceptance criteria before launch.",
        alt: "Validating system quality and security",
        details: [
          ["Proven performance", "Scenario and load tests verify response and concurrency targets"],
          ["Security review", "Vulnerabilities assessed and remediated against OWASP Top 10"],
          ["Launch criteria", "User acceptance testing secures business approval"],
        ],
      },
      {
        title: "Migration · Operations · Service levels",
        description:
          "Migration rehearsals and rollback plans reduce launch risk, while monitoring, SLAs, and improvement work sustain quality.",
        alt: "Migrating the system and managing service levels",
        details: [
          [
            "Minimal disruption",
            "Migration rehearsals and rollback plans reduce service interruption",
          ],
          ["Operating model", "Monitoring, alerts, and SLA-based incident procedures"],
          ["Continuous improvement", "Operational data defines and prioritises improvements"],
        ],
      },
    ],
  },
  applications: {
    eyebrow: "APPLICATIONS",
    title: "Applications",
    description:
      "From finance to enterprise, public sector, energy, smart home and mobility — work and services built as systems that stay up.",
    items: [
      {
        title: "Financial Services",
        description:
          "Connected mobile finance, payments, authentication, and group workflows for dependable services and operations.",
        icon: "financial",
      },
      {
        title: "Enterprise Systems",
        description:
          "Connected ERP, CRM, and business data for enterprise portals, workflows, and collaboration.",
        icon: "enterprise",
      },
      {
        title: "Public Services",
        description:
          "Digitised public workflows and citizen services with accessibility and security built in.",
        icon: "public",
      },
      {
        title: "Energy & Charging",
        description:
          "Integrated chargers, membership, payments, settlement, and control for EV and energy operations.",
        icon: "enterprise",
      },
      {
        title: "Smart Home & Display",
        description:
          "Connected appliances, IoT, and webOS displays for smart-home and commercial display services.",
        icon: "smartHome",
      },
      {
        title: "Mobility Platforms",
        description:
          "Connected vehicle, traffic, and location data for mobility control and user-service platforms.",
        icon: "financial",
      },
    ],
  },
  projects: {
    eyebrow: "BUILD CASES",
    title: "Key Projects",
    description: "See which systems we built for which work — and how far we ran them afterwards.",
    more: "See all build cases",
    items: [
      {
        title: "Integrated financial SI · Group communications",
        description:
          "Long-term build, enhancement, and operation of affiliated financial and mobile services",
        alt: "Integrated financial system project graphic",
        bullets: ["HCE prepaid card", "Group communications app", "Website enhancement"],
      },
      {
        title: "ThinQ Home AIoT · webOS · Enterprise cloud",
        description:
          "Architecture and delivery for Home AIoT services, webOS apps, and enterprise cloud",
        alt: "ThinQ, webOS, and enterprise cloud project graphic",
        bullets: ["ThinQ applications", "webOS applications", "Pro:Centric · SuperSign"],
      },
      {
        title: "EV charging platform",
        description: "End-to-end charger integration, control, and billing platform delivery",
        alt: "EV charging platform project graphic",
        bullets: ["Charger integration", "Control · Billing", "EVCP productisation"],
      },
    ],
  },
  clients: {
    eyebrow: "PARTNERS & CLIENTS",
    title: "Partners & clients",
    ariaLabel: "SI partners and clients",
  },
  backToTop: "Back to top",
} as const;
