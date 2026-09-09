export const solutionQdrive = {
  metadataTitle: "QDrive · AI Mobility Operations Platform",
  metadataDescription:
    "QDrive reads tachograph, diagnostic, location, and energy data with AI to improve safe driving, fleet operation, EV charging, and carbon performance.",
  hero: {
    eyebrow: "AI Mobility Operations Platform",
    title: "QDrive",
    description:
      "Tachograph, diagnostic, location and energy data read by AI —\nimproving safety, efficiency, charging and carbon performance.",
    scroll: "SCROLL",
  },
  intro: {
    eyebrow: "AI Mobility Operations Platform",
    title: "QDrive",
    description:
      "Tachograph, diagnostic, location and energy data read by AI —\nimproving safety, efficiency, charging and carbon performance.",
    dashboardAlt: "QDrive driving score and vehicle status dashboard",
  },
  overview: {
    eyebrow: "Overview",
    title: "Turning what the vehicles record into better operation",
    description:
      "Driving and diagnostic data show risky driving — and how you are doing on cost and carbon.",
    items: [
      [
        "Collecting vehicle data",
        "Tachograph records and diagnostic signals gathered,\nwith vehicle and trip state in one common format",
      ],
      [
        "Driving and safety analysis",
        "Speed, harsh acceleration and braking reveal\nrisky driving and where it can improve",
      ],
      [
        "Energy and charging",
        "Battery and energy use are watched,\nand charging and discharging schedules tuned",
      ],
      [
        "Carbon management",
        "Distance and energy data give the emissions figure —\nand the reduction achieved",
      ],
    ],
  },
  features: {
    eyebrow: "Features",
    title: "AI points to the next action in mobility operations",
    description:
      "Operators, fleet managers, and drivers work from the same data to reduce risk and waste.",
    items: [
      {
        title: "Fleet-wide control",
        description:
          "Combine location, trip state, incidents, faults, and risky-driving events to see the whole fleet and what needs attention first.",
        imageAlt: "Fleet-wide vehicle control screen",
        details: [
          [
            "Live overview",
            "See location, utilisation, operating state, and incidents on maps and metrics",
          ],
          [
            "Risk hotspot analysis",
            "Read repeated harsh manoeuvres in the context of weather and roads",
          ],
          [
            "Performance comparison",
            "Compare safety, fuel, and efficiency by vehicle, driver, and route",
          ],
        ],
      },
      {
        title: "Vehicle and driver operations",
        description:
          "Organise each vehicle's status and history, then catch fault signals early to manage maintenance timing from the asset register.",
        imageAlt: "Vehicle and driver operations screen",
        details: [
          [
            "Vehicle asset register",
            "View vehicle number, fuel type, age, mileage, and latest service in one record",
          ],
          [
            "Predictive maintenance",
            "Use OBD and CAN signals to anticipate faults and maintenance timing",
          ],
          [
            "Status and service history",
            "Attach driving, parked, inspection-needed, and work-order history to each vehicle",
          ],
        ],
      },
      {
        title: "Driver dashboard",
        description:
          "Bring together only what a driver needs while on the road, so safer driving and fuel-economy management need no extra operation.",
        imageAlt: "Driver operations dashboard",
        details: [
          [
            "Live driving score",
            "A score adjusted for route difficulty, time, and weather, plus eight risky-driving event counts",
          ],
          [
            "Instant coaching",
            "Guide the next improvement action when high RPM or harsh control is detected",
          ],
          [
            "Driving context",
            "Show speed, passenger load, headway, next stop, and shift time together",
          ],
        ],
      },
      {
        title: "Policy report agent",
        description:
          "Aggregate trip data into a report draft, complete with document formatting, then carry it through review, approval, and delivery to the right department.",
        imageAlt: "Policy report agent screen",
        details: [
          [
            "Automatic report drafting",
            "Create brief-style narrative and tables from operational, safety, and fuel metrics",
          ],
          [
            "Approval and document vault",
            "Submit a draft for approval and reopen the finished document by its document number",
          ],
          [
            "Department handoff",
            "Send data-backed improvement proposals to the responsible department after approval",
          ],
        ],
      },
      {
        title: "Driver-specific safety coaching",
        description:
          "Learn each driver's weak points and good habits from trip history, then show practical improvement actions and their expected benefit.",
        imageAlt: "Driver-specific safety coaching screen",
        details: [
          [
            "Weekly performance summary",
            "See distance, average fuel economy, and carbon reduction in one view",
          ],
          [
            "My pattern analysis",
            "Find weak time periods, best conditions, and improvement over time from trip history",
          ],
          [
            "Actionable coaching",
            "Pair actions such as reducing idling, keeping a steady speed, and anticipating signals with expected impact",
          ],
        ],
      },
      {
        title: "Carbon analysis and impact validation",
        description:
          "Calculate avoided emissions from DTG distance and fuel economy, then retain the methodology and cross-checks behind every reported figure.",
        imageAlt: "Carbon analysis and impact validation screen",
        details: [
          [
            "Distance and economy basis",
            "Calculate fuel and CO₂ reductions from DTG distance and fuel-economy improvements",
          ],
          ["Safety ↔ economy", "Analyse how driving habits correlate with fuel economy"],
          [
            "Baseline validation",
            "Compare the pre-rollout baseline and cross-check with OBD and DTG data",
          ],
        ],
      },
    ],
  },
  standards: {
    eyebrow: "Standards & Data Integration",
    title: "Everything the vehicle and the operation produce,\non one standard",
    description:
      "Driving, diagnostic, location, communication and charging data joined by standard, ready to analyse and act on.",
    caption: "Mobility data — what is collected, from which device, over which standard",
    columns: ["Data", "What is collected", "Device", "Standard / interface"],
    rows: [
      [
        "Trip records",
        "Speed, RPM, distance, harsh acceleration and braking, driving habits",
        "Digital tachograph (DTG)",
        "Tachograph standard · serial, USB",
      ],
      [
        "Vehicle diagnostics",
        "Engine, fuel, battery, fault codes, consumable condition",
        "On-board diagnostics (OBD)",
        "OBD-II PID · CAN·CAN-FD",
      ],
      [
        "Position and movement",
        "Live coordinates, speed, route and route sections",
        "GPS, GNSS and precise-positioning receivers",
        "NMEA 0183 · RTK·RTCM",
      ],
      [
        "Data transmission",
        "Vehicle, sensor and operational data sent live",
        "In-vehicle gateway and communication module",
        "LTE Cat M1 · MQTT·HTTPS",
      ],
      [
        "Energy and charging",
        "Battery condition, power use, charging sessions, charge plans",
        "BMS, chargers, charging infrastructure",
        "OCPP · ISO 15118",
      ],
      [
        "Emissions",
        "Emissions and reductions from distance, fuel and electricity",
        "Driving, diagnostic and energy data combined",
        "GHG Protocol · ISO 14064",
      ],
    ],
  },
  impact: {
    eyebrow: "Business Impact",
    title: "What QDrive gives you",
    items: [
      {
        number: "1",
        title: "One view of the fleet",
        description: "Location, driving and diagnostics,\nshared by drivers and operations",
      },
      {
        number: "2",
        title: "Safer driving, better maintenance",
        description: "Risky driving and faults caught early,\nfeeding coaching and maintenance",
      },
      {
        number: "3",
        title: "Energy and charging tuned",
        description: "Battery and power use per vehicle,\ntuning charging and deployment",
      },
      {
        number: "4",
        title: "Carbon performance",
        description: "Emissions from distance and fuel,\nwith each reduction verified",
      },
    ],
  },
  fit: {
    eyebrow: "Ideal Use Cases",
    title: "It suits operations like these",
    description: "For organisations managing driving, safety, energy and carbon together.",
    items: [
      [
        "Public transport, shuttles and MaaS",
        "Where many vehicles must be tracked,\nand safety and service quality managed alongside",
      ],
      [
        "Logistics, delivery and field service",
        "Fleets that must cover more ground while spending less\non fuel, accidents and repairs",
      ],
      [
        "Rental, car sharing and company fleets",
        "Where vehicle condition and usage history need standardising,\nand safety, maintenance and reporting need structure",
      ],
      [
        "EV fleets and charging infrastructure",
        "Where battery and charge state must feed the schedule,\nand energy cost and carbon reduction must be managed",
      ],
    ],
  },
  backToTop: "Back to top",
} as const;
