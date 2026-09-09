export const solutionEvcp = {
  metadataTitle: "EVCP · AI EV Charging Operations Platform",
  metadataDescription:
    "EVCP connects charger, usage, payment, and energy data and uses AI to predict faults and demand for better charging operations.",
  hero: {
    eyebrow: "AI EV Charging Operations Platform",
    title: "EVCP",
    description:
      "Chargers, usage, payment and energy data joined into one —\nwith AI predicting faults and demand, and tuning how you operate.",
    scroll: "SCROLL",
  },
  intro: {
    eyebrow: "AI EV Charging Operations Platform",
    title: "EVCP",
    description:
      "Chargers, usage, payment and energy data joined into one —\nwith AI predicting faults and demand, and tuning how you operate.",
    dashboardAlt: "EVCP charging site operations dashboard with map and charger status",
  },
  overview: {
    eyebrow: "Overview",
    title: "Charging data, turned into\nsteadier and leaner operation",
    description:
      "EVCP brings together charger integration, membership, payment and monitoring, and adds AI analysis for fault response and energy management.",
    items: [
      [
        "Managing every charger",
        "Chargers from different makers connected over OCPP,\nwith status and settings managed remotely",
      ],
      [
        "Predicting faults",
        "Charging state and error history reveal likely failures early and show what to inspect first",
      ],
      [
        "Membership, payment, settlement",
        "Members, bookings, payment methods, usage records\nand settlement — all handled in one place",
      ],
      [
        "Demand and energy",
        "Usage patterns and energy consumption inform\nplanning, pricing and load management",
      ],
    ],
  },
  operations: {
    eyebrow: "AI Operations Console",
    title: "Operations and AI analysis\non one screen",
    description:
      "Site and charger status is read together with usage data,\ngiving what you need to respond to faults and run the network better.",
    items: [
      {
        label: "Monitoring",
        title: "Site monitoring",
        description:
          "See every site and charger on the map, and open the detail\nand usage history straight away.",
        details: [
          ["By operator and region", "Pick the site from a list by operator or region"],
          ["Status and history per charger", "Charger status and recent usage in one view"],
          ["Straight from the map", "Choose the site on the map itself"],
        ],
      },
      {
        label: "Dashboard",
        title: "Operations dashboard",
        description:
          "Arrange the charts you want, and watch charger status, revenue and energy delivered as it happens.",
        details: [
          ["Monthly revenue", "Revenue trend by period"],
          ["Energy delivered", "Monthly totals show the scale of the operation"],
          ["Chargers in service", "By region — available, charging, offline and faulty"],
        ],
      },
      {
        label: "AI Insight",
        title: "Predicting faults, demand and energy",
        description:
          "Charging state, error history, usage patterns and energy consumption\nare read by AI to suggest what the operator should look at first.",
        details: [
          ["Early warning", "Repeated errors put the most likely failures at the top of the list"],
          ["Demand forecast", "Patterns by hour, day and area show expected demand"],
          ["Energy recommendations", "Consumption and tariffs help spread load and adjust hours"],
        ],
      },
      {
        label: "Event",
        title: "Live event monitoring",
        description:
          "Charger events are collected live, shown in a list and on the map,\nand timed to the moment the state changed.",
        details: [
          ["Events as they happen", "State changes recorded in the order they occurred"],
          ["Where it happened", "The site is shown on the map at the same time"],
          ["Change history", "Charger ID, site name and the time of the change"],
        ],
      },
      {
        label: "Search",
        title: "Finding a site on the map",
        description:
          "Roaming partner sites and their chargers can be searched on the map.\nThe driver app and the admin app share the same map module.",
        details: [
          ["Site and charger detail", "Detail for each site and charger, from the map"],
          ["Search by address", "Find a site by typing the address"],
          ["Filter by operator and type", "Filter by operator and charger type"],
        ],
      },
    ],
  },
  architecture: {
    eyebrow: "Service Architecture",
    title: "Separate services, so a fault stays small\nand growth stays easy",
    description:
      "Membership, charger integration (OCPP), payment and roaming each stand alone — limiting fault impact and making expansion simple.",
    items: [
      ["Membership", "Sign-up, authentication, tariffs and usage history as their own service"],
      [
        "Charger integration (OCPP)",
        "OCPP version and compatibility checked before the charger joins the gateway",
      ],
      ["Payment", "Charging billed and settled per session, with payment gateway integration"],
      ["Roaming", "Roaming between operators widens where drivers can charge"],
    ],
  },
  reference: {
    title: "Built for a client, kept as a product",
    stats: [
      ["OCPP 1.6J", "Experience integrating and operating chargers"],
      ["OCPP 2.0.1", "Features fitted to each business"],
      ["Extension standards", "Designed for OCPI roaming and ISO 15118 communication"],
      ["LTE Cat M1", "Our own communication module (2025)"],
    ],
    cases: [
      {
        eyebrow: "Energy · SK Energy",
        title: "EV charging platform",
        details: [
          ["The problem", "No platform for membership, integration, payment or monitoring"],
          ["What we did", "Built and ran microservices on OCPP, then retained them as EVCP"],
          ["The result", "A reusable platform containing everything a charging business needs"],
        ],
      },
      {
        eyebrow: "Our own module",
        title: "OCPP LTE module",
        details: [
          [
            "",
            "A Mini PCI LTE Cat M1 module developed in-house (2025) — including charging communication hardware",
          ],
        ],
      },
    ],
    linkLabel: "See all build cases",
  },
  fit: {
    eyebrow: "Ideal Use Cases",
    title: "It suits operators like these",
    description: "For operators starting out in charging, or widening what they already run.",
    items: [
      [
        "New to the charging business",
        "Where membership, payment and monitoring must be built from nothing",
      ],
      [
        "Running chargers from several makers",
        "Chargers from different makers connected over OCPP\nand managed on one screen",
      ],
      ["Growing the business in stages", "Add what is needed now, leaving roaming for later"],
      ["Operating under your own brand", "Where you decide the screens and pricing policy"],
    ],
  },
  backToTop: "Back to top",
} as const;
