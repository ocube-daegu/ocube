export const licenseQt = {
  metadataTitle: "Qt — Cross-Platform UI Framework",
  metadataDescription:
    "Qt brings one framework and one codebase to desktop and embedded platforms, with local engineering support from OCUBE.",
  hero: {
    eyebrow: "GLOBAL PARTNER · QT",
    title: "Qt",
    subtitle: "Software for more than one platform",
    description:
      "One codebase builds applications for desktop and for embedded devices,\nand the operator interface (HMI) is developed in the same framework.",
    imageAlt: "People crossing a sunlit interior viewed from above",
    scroll: "SCROLL",
  },
  framework: {
    eyebrow: "Qt Developer Framework",
    title: "Modules and tools that take one\ncodebase to many platforms",
    items: [
      [
        "Qt Framework essentials",
        "Core libraries common to the major platforms —\nwith binary and source compatibility under Qt's versioning policy",
      ],
      [
        "Qt Framework add-ons",
        "Graphics, networking, multimedia and whatever else\nthe platform calls for",
      ],
    ],
    link: "About Qt Framework",
  },
  tools: {
    eyebrow: "Qt Development Tools",
    title: "Development tools",
    imageAlt: "Illustration of a developer and a robot wearing a virtual-reality headset",
    items: [
      [
        "The Qt Creator environment",
        "Editing the interface, completing the code, debugging visually\nand profiling — in one place",
      ],
      ["Build tools", "qmake and CMake keep the build simple"],
      [
        "Testing and debugging",
        "Unit tests on Qt Test, with GUI automation tools brought in per project",
      ],
    ],
    link: "About Qt development tools",
  },
  support: {
    eyebrow: "Partnership",
    title: "OCUBE × The Qt Company",
    description:
      "OCUBE is an official partner of The Qt Company, and in 2010 was the first in Korea\nto become a Nokia Qt Certified Partner.",
    items: [
      ["Licence guidance", "Which Qt licence suits the size of\nthe project and the target device"],
      ["Licence supply", "Genuine licences supplied and renewed,\nwith compliance looked after"],
      ["Consulting", "From the first evaluation through training\nto integration engineering"],
    ],
    contact: "Get in touch",
  },
  portfolio: {
    eyebrow: "Qt-based Portfolio",
    title: "Work built on Qt",
    items: [
      ["Qt Porting", "Qt ported to the Qualcomm APQ8009"],
      ["System Aircon Monitoring", "Monitoring software for a system air conditioner"],
      ["Chiller HMI", "HMI for an industrial chiller"],
      ["Audio Matrix Controller", "Mobile app for an audio matrix controller"],
    ],
    link: "More about Qt",
  },
  backToTop: "Back to top",
} as const;
