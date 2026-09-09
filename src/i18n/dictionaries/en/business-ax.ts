export const businessAx = {
  metadataTitle: "AX · AI Transformation",
  metadataDescription:
    "OCUBE AX — finding where AI can help in industrial data, automating reporting, and carrying AI judgement into action once a person approves it.",
  hero: {
    eyebrow: "AX, From Insight to Action.",
    title: "Better judgement, faster execution —\nchanging how companies and industries run.",
    scroll: "SCROLL",
  },
  whatWeDo: {
    eyebrow: "WHAT WE DO",
    title: "AX · AI Transformation",
    description:
      "We decide where AI belongs in your work, then carry its judgement through to action.\nSix steps, from diagnosing the data to building and running it.",
    steps: [
      {
        title: "Finding the opportunity · Checking the data",
        description:
          "We pick the work where AI pays off most, then check whether the data to train it actually exists.",
        alt: "Finding AI opportunities by checking equipment and business system data",
        details: [
          [
            "Choosing candidates",
            "Work heavy with repeated decisions and waiting, ranked by expected gain and difficulty",
          ],
          [
            "Data check",
            "Judging trainability from the quality and labelling of equipment and business system data",
          ],
          [
            "Data collection",
            "Equipment connected over OPC-UA, Modbus and MQTT, with operating data organised",
          ],
        ],
      },
      {
        title: "Standardising data · Turning it into knowledge",
        description:
          "Equipment, document and event data are organised under one shared meaning, forming a knowledge base that models and agents both draw on.",
        alt: "Standardising scattered data and connecting it through shared meaning",
        details: [
          [
            "One data format",
            "Equipment names and codes unified, with relationships defined through industry terms and an ontology",
          ],
          [
            "Documents and images linked",
            "Documents, drawings and images searched by meaning, with their data relationships visible",
          ],
          [
            "A shared vocabulary",
            "Time-series, events and text tied together so models and agents read the same thing",
          ],
        ],
      },
      {
        title: "Modelling · Training",
        description:
          "We compare models against the task, security rules and operating conditions, weighing accuracy against the cost of false alarms.",
        alt: "Comparing and training AI models for each operational task",
        details: [
          [
            "Model per task",
            "Time-series models for anomalies, maintenance and forecasting; generative AI with RAG for documents",
          ],
          [
            "Combining models",
            "An in-house sLLM and a commercial LLM API combined to fit the security requirements",
          ],
          [
            "How we choose",
            "Experiment tracking and cross-validation, plus what a false alarm actually costs the team",
          ],
        ],
      },
      {
        title: "Field validation · Human check",
        description:
          "Field validation proves the gain, and human review and approval then set how far it runs on its own.",
        alt: "Validating AI decisions with operating data and human approval",
        details: [
          [
            "Measuring the effect",
            "Before and after compared on the same basis using real operating data (PoC)",
          ],
          [
            "Human in the loop",
            "The reasoning is checked and unclear cases feed the next round of training",
          ],
          [
            "Agreeing thresholds",
            "Alarm levels and autonomy tuned with the team, weighing false alarms against missed ones",
          ],
        ],
      },
      {
        title: "AI agents · Connecting the systems",
        description:
          "AI is wired into MES, ERP and equipment so analysis flows through to reporting, approval and action.",
        alt: "Connecting AI agents with business systems and equipment",
        details: [
          [
            "Into the work",
            "Natural-language agents handle queries and reports; equipment faults follow detect → propose → approve → act → confirm",
          ],
          [
            "Choosing deployment",
            "Cloud, on-premises or air-gapped — whichever the security requirements call for",
          ],
          [
            "System integration",
            "Connected to MES and ERP by API so it works inside the existing flow",
          ],
        ],
      },
      {
        title: "Operating · Keeping it learning",
        description:
          "We keep watching how the model behaves, and when accuracy slips we retrain and redeploy.",
        alt: "Monitoring model performance and repeating retraining and deployment",
        details: [
          [
            "Watching data and accuracy",
            "Shifts in input data and model accuracy signal when to retrain",
          ],
          [
            "Versions and rollback",
            "Deployment history is kept so a proven earlier version can be restored",
          ],
          [
            "Continuous improvement",
            "User feedback and new data go back into training, followed by fresh validation",
          ],
        ],
      },
    ],
  },
  applications: {
    eyebrow: "Applications",
    title: "Where it applies",
    description:
      "We connect data and AI to real industry work so that the way you operate actually changes.",
    items: [
      {
        title: "Enterprise",
        description: "AI agents automate repetitive work and support knowledge use and decisions.",
      },
      {
        title: "Manufacturing",
        description:
          "AI analysis of production and quality data optimises processes and automates quality.",
      },
      {
        title: "Mobility",
        description:
          "Vehicle and traffic data make movement and operations safer and more efficient.",
      },
      {
        title: "Energy",
        description:
          "Energy data and optimised demand and consumption make operations more efficient.",
      },
      {
        title: "Public",
        description: "Public data and AI automate civil, administrative and customer service work.",
      },
    ],
  },
  projects: {
    eyebrow: "BUILD CASES",
    title: "Key Projects",
    description: "See how data became judgement, and judgement became better operations.",
    more: "See all build cases",
    items: [
      {
        title: "Autonomous paper mill operation with AI-OT",
        description:
          "An autonomous platform joining equipment, energy, quality and safety across the paper process.",
        alt: "Autonomous paper mill operation with AI-OT",
        bullets: ["AI-OT", "Predictive Maintenance", "MLOps"],
      },
      {
        title: "Factory Insight AI",
        description:
          "Early fault detection on screw-fastening and pick-and-place robots, with causes and remedies explored in conversation.",
        alt: "Factory Insight AI project",
        bullets: ["LSTM Autoencoder", "LLM Assistant", "LightGBM"],
      },
      {
        title: "AI Smart Optimizer",
        description:
          "Anomaly detection and thermal mass estimation for heat-treatment equipment, with recommended process settings.",
        alt: "AI Smart Optimizer project",
        bullets: ["XGBoost", "Transformer", "Edge Gateway"],
      },
    ],
  },
  clients: {
    eyebrow: "PARTNERS & CLIENTS",
    title: "Partners & clients",
    ariaLabel: "AX partners and clients",
  },
  backToTop: "Back to top",
} as const;
