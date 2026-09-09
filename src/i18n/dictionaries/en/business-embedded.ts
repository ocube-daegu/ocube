export const businessEmbedded = {
  metadataTitle: "Embedded · Software Engineering",
  metadataDescription:
    "OCUBE Embedded — vehicle electronics and industrial device software, proven in mass production with seven global automotive groups, developed from requirements analysis through integration testing to mass-production support.",
  hero: {
    eyebrow: "Embedded, From Technology to Product.",
    title:
      "From mobility to industrial devices,\nwe create smarter connections through innovative software\nand make every product distinct.",
    scroll: "SCROLL",
  },
  capabilities: {
    eyebrow: "CAPABILITIES",
    title: "Three core capabilities",
    items: [
      {
        title: "Cyber Security",
        description:
          "Threat analysis, architecture, implementation, validation, and certification based on ISO/SAE 21434 and R155.",
      },
      {
        title: "Automotive",
        description:
          "AUTOSAR architecture, implementation, and validation under ISO 26262 functional safety and ASPICE processes.",
      },
      {
        title: "Edge Device Connectivity",
        description:
          "Development, validation, and security from precision sensor and industrial equipment control to home IoT.",
      },
    ],
  },
  whatWeDo: {
    eyebrow: "WHAT WE DO",
    title: "Embedded · Software Engineering",
    description:
      "From requirements and platforms to HMI development,\nfunctional safety validation, and production support,\nwe deliver one connected engineering process.",
    steps: [
      {
        title: "Requirements analysis · System architecture",
        description:
          "We turn functional and safety requirements plus hardware constraints into design and validation criteria, reducing production-stage rework.",
        alt: "Requirements analysis and system architecture for an embedded product",
        details: [
          [
            "Requirement separation",
            "Functional and safety requirements (HARA and ASIL) defined in a traceable structure",
          ],
          [
            "Constraint-aware architecture",
            "Software architecture and staged validation accounting for memory, power, and heat",
          ],
          ["Standards decision", "AUTOSAR Classic or Adaptive selected to fit the project"],
        ],
      },
      {
        title: "Board bring-up · BSP integration",
        description:
          "We bring up bootloaders, kernels, and drivers on target hardware and establish a reproducible board support package build.",
        alt: "Board support package connecting a robot and sensor",
        details: [
          [
            "Board porting",
            "Bootloader, kernel, and drivers brought onto the target board with peripherals validated one by one",
          ],
          [
            "Reproducible build",
            "A Yocto-based BSP that gives every developer the same build result",
          ],
          ["Early metrics", "Boot time and memory use measured early against production targets"],
        ],
      },
      {
        title: "Operating system · Platform setup",
        description:
          "We configure the OS, isolation, and recovery architecture around real-time, application ecosystem, and update requirements.",
        alt: "Embedded operating system and platform architecture",
        details: [
          [
            "OS selection",
            "QNX or an RTOS where timing is critical; Linux or Android Automotive (AAOS) where an app ecosystem matters",
          ],
          [
            "Domain isolation",
            "Containers and hypervisors separate safety functions from infotainment",
          ],
          ["OTA-ready", "A/B partitions and automatic recovery after failed updates"],
        ],
      },
      {
        title: "Automotive HMI · Middleware development",
        description:
          "We develop the vehicle interface and sensor/service communications together for a consistent experience and reliable data flow.",
        alt: "Automotive HMI and middleware development",
        details: [
          ["Automotive HMI", "Qt and QML interfaces developed to minimise frame drops"],
          [
            "Vehicle networks",
            "SOME/IP, CAN, and automotive Ethernet middleware development and integration",
          ],
          ["Domain applications", "Service layers for navigation, media, HVAC, and more"],
        ],
      },
      {
        title: "Integration validation · Functional safety",
        description:
          "HIL, vehicle tests, and static analysis validate requirements, safety, and security while detecting regression defects early.",
        alt: "Integrated automotive software safety and security validation",
        details: [
          ["Coverage validation", "Requirements confirmed through HIL and vehicle testing"],
          [
            "Standards process",
            "ISO 26262 functional safety and ISO/SAE 21434 cybersecurity (TARA)",
          ],
          [
            "Regression prevention",
            "MISRA C static analysis plus unit and integration tests connected to CI",
          ],
        ],
      },
      {
        title: "Optimisation · Production support",
        description:
          "We tune boot, response, and memory to target and connect flashing, inspection, and update systems to the production line.",
        alt: "Optimising an embedded product for the production line",
        details: [
          ["Target optimisation", "Boot time, response latency, and memory profiling"],
          ["Production line", "Flashing and inspection systems with UDS diagnostics support"],
          [
            "Compliance and support",
            "UN R156 software update response and post-production operations",
          ],
        ],
      },
    ],
  },
  projects: {
    eyebrow: "BUILD CASES",
    title: "Key Projects",
    description:
      "Projects actually delivered across automotive, factory automation, home IoT and more.",
    more: "See all build cases",
    items: [
      {
        title: "Hyundai wired and OTA update development",
        description: "Edge-device OTA solution",
        alt: "Hyundai wired and OTA update project graphic",
        bullets: ["DCU · CCU", "IVI", "AMP · HUD · DSM", "Edge Device"],
      },
      {
        title: "AUTOSAR (Mobilgene) development",
        description: "ASPICE-compliant process",
        alt: "AUTOSAR development project graphic",
        bullets: [
          "AAOS · Linux · QNX",
          "CarPlay · AndroidAuto development and certification",
          "Connectivity (Telematics · BT · WiFi)",
        ],
      },
      {
        title: "Global OEM Connected Service",
        description: "CSMS and TARA response",
        alt: "Global OEM connected service project graphic",
        bullets: [
          "ISO/SAE 21434 & R155",
          "CSMS · TARA deliverables and certification",
          "Crypto · Secure Lib · HSM development",
        ],
      },
    ],
  },
  clients: {
    eyebrow: "PARTNERS & CLIENTS",
    title: "Partners & clients",
    ariaLabel: "Embedded partners and clients",
  },
  backToTop: "Back to top",
} as const;
