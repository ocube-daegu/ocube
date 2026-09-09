export const solutionFactoryq = {
  metadataTitle: "QFactory · Manufacturing AI Platform",
  metadataDescription:
    "QFactory connects process, equipment, quality, and energy data to predict faults and waste and support better action on the line.",
  hero: {
    eyebrow: "M.AX Platform",
    title: "QFactory",
    description:
      "Process, equipment, quality and energy data joined into one —\npredicting faults and waste, and pointing to the right action.",
    scroll: "SCROLL",
  },
  intro: {
    eyebrow: "M.AX Platform",
    title: "QFactory",
    description:
      "Process, equipment, quality and energy data joined into one —\npredicting faults and waste, and pointing to the right action.",
    dashboardAlt: "QFactory manufacturing AI operations dashboard",
  },
  overview: {
    eyebrow: "Overview",
    title: "Not one machine — the whole plant",
    description:
      "QFactory leaves your equipment as it is, gathers data from the processes that matter,\nand carries predictions through into action on the line.",
    items: [
      [
        "Plant data, unified",
        "Equipment, process and quality data joined, so the state of the whole plant is visible in one place",
      ],
      [
        "Live monitoring and anomaly detection",
        "Equipment and flow watched continuously, so departures from normal surface early — with likely causes",
      ],
      [
        "Predictive maintenance and quality",
        "Failure likelihood, remaining useful life and quality drift predicted, pointing to when to inspect and what to do",
      ],
      [
        "Production and energy optimisation",
        "Process conditions and energy use analysed, with operating settings recommended for better output and efficiency",
      ],
    ],
  },
  applications: {
    eyebrow: "Manufacturing AX",
    title: "Six AI capabilities\nacross the whole of plant operation",
    description: "Start with whichever fits the problem, then widen the proven scope step by step.",
    noteTitle: "Adopting it in stages",
    note: "Nothing is ripped out. Add-on sensors and edge systems sit alongside what you have, and coverage grows from the process that needs it most.",
    items: [
      {
        number: "01",
        label: "Data Foundation",
        title: "Unifying plant data for AI",
        description:
          "Control, quality and production systems and sensor data, aligned by time, job and machine.",
        details: [
          ["Data joined", "Process · equipment · quality · energy · logistics"],
          [
            "How it is used",
            "Consistency checks, root-cause tracing, and standard data for training",
          ],
        ],
      },
      {
        number: "02",
        label: "Energy AI",
        title: "Optimising heat generation and use",
        description:
          "Heat generation and steam consumption read together, with settings that cut both oversupply and shortfall.",
        details: [
          ["Data joined", "Combustion · steam · fuel · air · temperature and humidity"],
          ["How it is used", "Balancing generation and use across incinerator, boiler and dryer"],
        ],
      },
      {
        number: "03",
        label: "Equipment AI",
        title: "Equipment health and remaining life",
        description:
          "Changes in rotating and drying equipment are read to predict faults, risk and how much life is left.",
        details: [
          [
            "Data joined",
            "Vibration · current · temperature · pressure · flow · maintenance history",
          ],
          ["How it is used", "Early warning, maintenance priority, downtime avoided"],
        ],
      },
      {
        number: "04",
        label: "Quality AI",
        title: "Quality prediction and supply-chain tracing",
        description:
          "From raw material and additive through to final quality, time and lot history are linked to find where the variance came from.",
        details: [
          [
            "Data joined",
            "Concentration · particle size · process settings · inspection · shipping lot",
          ],
          [
            "How it is used",
            "Quality prediction, root-cause tracing, feedback up the supply chain",
          ],
        ],
      },
      {
        number: "05",
        label: "Safety AI",
        title: "Video AI for safety",
        description:
          "Video and equipment events read together to detect unsafe behaviour, entry into restricted areas, fire and other incidents.",
        details: [
          ["Data joined", "Live video streams (RTSP) · work zones · equipment alarms"],
          ["How it is used", "Alerts by severity, history, false-alarm feedback"],
        ],
      },
      {
        number: "06",
        label: "AI Operations",
        title: "Running the models, widening autonomy",
        description:
          "Training, deployment and accuracy are managed, and recommend → approve → act → check runs as one flow.",
        details: [
          ["What is tracked", "Model and data versions, accuracy, and shifts in the data"],
          [
            "How it is used",
            "Continuous retraining and rollback, edge integration, and autonomy widened in steps",
          ],
        ],
      },
    ],
  },
  architecture: {
    eyebrow: "Features",
    title: "From diagnosing the process\nto running the models",
    description:
      "Equipment, process, operations and performance data analysed and improved as one flow.",
    items: [
      {
        label: "Detect",
        title: "Detailed equipment diagnosis",
        description:
          "Vacuum pumps, heaters, vibration and temperature sensors are read to find risk and early warning signs before the run.",
        details: [
          [
            "Health assessment",
            "One combined verdict across pumps, heaters, vibration and temperature",
          ],
          ["Reviewing the verdict", "A person separates false alarms from real faults"],
          [
            "Moving on safely",
            "Only approved findings carry into process design and live monitoring",
          ],
        ],
      },
      {
        label: "Recommend",
        title: "Recommending the process recipe",
        description:
          "Product, loading and past results are analysed to propose the best operating profile, stage by stage.",
        details: [
          ["Entering the conditions", "Product, weight, thickness and the rest"],
          [
            "Generating the profile",
            "Target temperature and hold time designed from successful cycles and AI prediction",
          ],
          [
            "Applied only on approval",
            "The reasoning and expected outcome are shown, and a person accepts or declines",
          ],
        ],
      },
      {
        label: "Monitor",
        title: "Live process monitoring",
        description:
          "A 3D view of the equipment, with temperature, current and vacuum trends, watches the process as it runs.",
        details: [
          ["Many signals at once", "Temperature, current, vacuum and ambient data on one timeline"],
          [
            "Process alerts",
            "Departures from the normal pattern recorded with severity and likely cause",
          ],
          [
            "Operator action",
            "Warnings acknowledged, the process halted, and what was done kept on record",
          ],
        ],
      },
      {
        label: "Analyze",
        title: "Cycle-level analysis",
        description:
          "A finished run is replayed in order, checking when the AI called it and what the sensors were doing.",
        details: [
          [
            "Replay by the second",
            "Temperature, vacuum, process step and logs synchronised on one timeline",
          ],
          ["Replayed in 3D", "Equipment and product state played back in three dimensions"],
          [
            "Tracing the cause",
            "Detection scores compared against sensor movement to shortlist the cause",
          ],
        ],
      },
      {
        label: "Measure",
        title: "Process KPI analysis",
        description:
          "Equipment, process, yield and quality measures are analysed to show how close you are to target and what to fix first.",
        details: [
          [
            "Key measures together",
            "Equipment, energy, process and quality performance against target",
          ],
          ["Overall diagnosis", "The weak measures are found and put in order of priority"],
          [
            "Comparing cycles",
            "Performance by period and cycle, and whether the recommendation actually helped",
          ],
        ],
      },
      {
        label: "Operate",
        title: "Managing the models",
        description:
          "Accuracy and versions managed through an MLOps practice, with retraining as needed.",
        details: [
          ["Models and data", "Training data, model versions, accuracy and where each was used"],
          ["Retraining on feedback", "Confirmed normal and fault verdicts decide when to retrain"],
          [
            "Verified before it goes live",
            "Compared against the current version; only an approved model goes in",
          ],
        ],
      },
    ],
  },
  comparison: {
    eyebrow: "Why AI",
    title: "AI finds the warning signs sooner —\nand says what to do",
    description:
      "The small drifts, the causes and the right time to service — the things a threshold alarm alone tends to miss.",
    caption: "Threshold-based monitoring compared with QFactory manufacturing AI",
    columns: ["Aspect", "Threshold-based monitoring", "QFactory manufacturing AI"],
    rows: [
      [
        "Anomaly detection",
        "Alarms once a fixed limit is passed — after the fact",
        "Learns the normal pattern, then catches small departures early",
      ],
      [
        "Finding the cause",
        "Someone traces the logs by hand",
        "Generative AI answers with likely causes and remedies",
      ],
      [
        "Process settings",
        "Fixed recipe kept in place",
        "Profiles recommended from condition and quality data",
      ],
      [
        "Maintenance",
        "By interval, or after failure",
        "Predictive maintenance from remaining useful life",
      ],
      ["Operation", "Tuned by hand, then left alone", "Data shifts watched, models retrained"],
    ],
  },
  fit: {
    eyebrow: "Ideal Use Cases",
    title: "It suits plants like these",
    description: "For plants dealing with the kind of drift an alarm never catches.",
    items: [
      [
        "Lines that manage quality on threshold alarms alone",
        "Slow decline inside the normal range goes unnoticed,\nand the problem only shows up downstream",
      ],
      [
        "Processes that rest on an experienced eye",
        "Heat treatment and assembly, where quality shifts\nwhen the operator changes",
      ],
      [
        "Continuous lines where a stop is a loss",
        "Round-the-clock plants that can only schedule maintenance if they know when it will fail",
      ],
      [
        "Plants where energy is a large part of the cost",
        "Savings appear only when equipment, process and energy are looked at together",
      ],
    ],
  },
  backToTop: "Back to top",
} as const;
