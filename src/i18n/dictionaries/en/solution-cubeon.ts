import { solutionCubeon as ko } from "../ko/solution-cubeon";

export const solutionCubeon = {
  ...ko,
  metadataTitle: "Cubeon — Industrial AI Operating Platform",
  metadataDescription:
    "Cubeon — an industrial AI operations platform that standardises industrial data and carries AI judgement through to human approval and, within a proven scope, limited automatic execution.",
  hero: {
    eyebrow: "Industrial AI Operating Platform",
    title: "Cubeon",
    description:
      "Connect data, AI, and operational execution in one platform—\nfrom decisions and approval through action and verification.",
    scroll: "SCROLL",
  },
  intro: {
    eyebrow: "Industrial AI Operating Platform",
    title: "Cubeon",
    description:
      "Connect data, AI, and operational execution in one platform—\nfrom decisions and approval through action and verification.",
    dashboardAlt: "Cubeon operations dashboard",
  },
  overview: {
    eyebrow: "Overview",
    title: "Connect data and AI to the way your organization operates",
    description:
      "Cubeon manages data connections, AI models and agents,\napprovals, execution, and result verification in one platform.",
    items: [
      [
        "Data and system connectivity",
        "Connect equipment, sensors, business systems,\ndocuments, and video through standard interfaces",
      ],
      [
        "A shared vocabulary",
        "Different names and formats reconciled under shared terms and relationships,\nso context and meaning line up",
      ],
      [
        "Model and agent operations",
        "Manage training, deployment, performance, and access\nfor analytical models and specialist agents",
      ],
      [
        "Approval, action, verification",
        "Review evidence, approve actions, execute safely,\nand verify results and history",
      ],
    ],
  },
  features: {
    eyebrow: "Features",
    title: "Six core modules, from data through to action",
    description:
      "Knowledge and AI services run on one common data foundation,\nand act safely within your own approval process.",
    items: [
      {
        label: "Data Foundation",
        title: "Unified data management",
        description:
          "Structured, unstructured and industrial data across the company\nis connected and prepared in a form AI can use.",
        details: [
          [
            "Source connections",
            "Core systems, equipment, documents, APIs and sensors through standard connectors",
          ],
          ["Cleansing pipeline", "Connect → parse → cleanse → standardise → build the dataset"],
          [
            "Quality checks",
            "Completeness, consistency, freshness and validity, watched continuously",
          ],
        ],
      },
      {
        label: "Knowledge Intelligence",
        title: "Knowledge management on an ontology",
        description:
          "Meaning, relationships and context are joined\ninto a body of knowledge that belongs to your company.",
        details: [
          ["Knowledge graph", "Classes, entities and relationships explored as a graph"],
          ["Semantic model", "Ontology schema and property mapping"],
          ["Revision history", "Ontology versions and domain classifications"],
        ],
      },
      {
        label: "AI Agent",
        title: "Knowledge-based AI agent service",
        description:
          "Grounded in your knowledge and data, it understands the question\nand carries through to analysis, reasoning and the work itself.",
        details: [
          [
            "Reasoning shown",
            "Each step visible, from reading the intent to analysing and summarising",
          ],
          ["Tool use", "Knowledge search, document lookup, database queries and report generation"],
          ["Sources cited", "The knowledge and data used, with how recent it is"],
        ],
      },
      {
        label: "Model Hub",
        title: "AI Model Hub",
        description:
          "From cloud LLMs to on-premises LLMs and small language models—\nconnected and operated to suit the work and the security environment.",
        details: [
          [
            "Choosing the deployment",
            "Cloud, private or on-premises, as the security requirements demand",
          ],
          ["Gateway routing", "Models assigned per task, with latency and throughput managed"],
          ["Model governance", "Approved models, access limits and audit logs in one place"],
        ],
      },
      {
        label: "Workflow & Action",
        title: "Automation and execution",
        description:
          "What the AI finds is carried through to lookups, documents,\nalerts, approvals and the work itself.",
        details: [
          ["Closed-loop execution", "Search → analyse → recommend → approve → act"],
          ["Approval routing", "An approval queue, with priority and overdue warnings"],
          [
            "Outputs",
            "Purchase orders and reports generated automatically, with a trail of what was done",
          ],
        ],
      },
      {
        label: "AI Governance",
        title: "Security, permissions and operations",
        description:
          "Data permissions, agent permissions, logs, and model and knowledge versions—\nall managed together.",
        details: [
          ["Three layers of permission", "Data, agent and model permissions managed by role"],
          [
            "Audit and monitoring",
            "Logs of lookups, actions and permission changes, with security events tracked",
          ],
          ["Version control", "Knowledge and model versions, with a record of policy approvals"],
        ],
      },
    ],
  },
  architecture: {
    eyebrow: "Architecture",
    title: "Combine the functions you need\nwith eight shared modules",
    description:
      "Start with the modules and domain capabilities you need,\nthen expand the same operating foundation step by step.",
    view: "View screen",
    previewClose: "Close screen preview",
    previewAlts: [
      "Cubeon data connectivity management screen",
      "Cubeon data pipeline management screen",
      "Cubeon semantic layer management screen",
      "Cubeon AI model operations screen",
      "Cubeon specialist AI agent operations screen",
      "Cubeon workflow orchestration screen",
      "Cubeon unified monitoring and audit screen",
      "Cubeon work copilot screen",
    ],
    items: [
      {
        title: "Connect",
        summary:
          "Connects sources that have little in common — controllers (PLC), sensors, manufacturing execution (MES) and enterprise resource planning (ERP).",
        points: [
          "Edge collection and recovery — Data held locally when the network drops, sent again once it is back",
          "Secure connections — Encryption, device authentication and role-based access protect data in transit",
        ],
        tags: ["Industrial protocols", "Integration APIs"],
      },
      {
        title: "Fabric",
        summary:
          "Streaming and scheduled data alike, stored, cleansed and delivered without drama.",
        points: [
          "Operational visibility — Latency and error rates measured at every stage, from collection to control, to find where it hurts",
          "Scaling in steps — The same proven structure reused, from one line to the whole company",
        ],
        tags: ["Streaming", "Batch"],
      },
      {
        title: "Semantic",
        summary:
          "A shared data format and an ontology of terms and relationships bring names and meanings into line.",
        points: [
          "Consistent quality — One format, quality checks and gap filling leave the data fit to analyse",
          "Search by relationship — Follow the links between data, documents and work to find what you need",
        ],
        tags: ["Industry terms and relationships (ontology)"],
      },
      {
        title: "ModelOps",
        summary:
          "Training, validation and deployment history are kept, accuracy is watched in service, and the model is retrained when it needs to be.",
        points: [
          "Detecting change — Shifts in input data and predictions signal when to retrain",
          "Audit trail — Every judgement and action recorded, ready for quality and regulatory questions",
        ],
        tags: ["Train, validate, deploy, retrain"],
      },
      {
        title: "Agents",
        summary: "Agents that answer questions, read documents and get work done.",
        points: [
          "Grounded answers — Answers built on the documents and data found, with the sources kept",
          "Permission aware — Role-based access decides which knowledge and functions each person can reach",
        ],
        tags: ["Retrieval-augmented generation (RAG)", "In-house small language model (sLLM)"],
      },
      {
        title: "Orchestrator",
        summary:
          "Several agents, each with its role and turn, brought together to finish one piece of work.",
        points: [
          "Bringing judgements together — What each agent concludes and recommends, merged into a single flow",
          "Approval branching — Risk and reversibility decide which approval path an action takes",
        ],
        tags: ["AI tool and system integration"],
      },
      {
        title: "Console",
        summary: "Detection, judgement and execution, managed on one screen.",
        points: [
          "One operations dashboard — Service health, response time, throughput, errors and work in progress, all in one view",
          "Change and rollback — Changes to models, knowledge and settings are recorded, and an earlier version can be restored",
        ],
        tags: [],
      },
      {
        title: "Copilot",
        summary:
          "Choose what answers the questions — a commercial large language model, or a small one running in-house.",
        points: [
          "Deployment choice — A commercial AI service, an in-house build, or a network cut off from the internet — whichever the rules require",
          "A fixed data boundary — Policy fixes where restricted data is processed, so it never crosses the line",
        ],
        tags: [],
      },
    ],
  },
  structure: {
    eyebrow: "Product Structure",
    title: "Extend domain capabilities on a shared core",
    description:
      "Reuse the common foundation for data, AI, and execution, then add the domain packs and copilots required for each challenge.",
    items: [
      [
        "Shared operating foundation",
        "Horizontal Core",
        "Combine eight modules from Connect through Console to establish shared standards for data, AI operations, approval, and execution.",
      ],
      [
        "Manufacturing domain pack",
        "Manufacturing Pack",
        "Apply anomaly detection, predictive maintenance, quality prediction, process optimization, and energy optimization to manufacturing.",
      ],
      [
        "Safety domain pack",
        "Safety Pack",
        "Analyze video, sensors, and operational events together to identify risk and provide evidence and response priorities.",
      ],
      [
        "Knowledge service",
        "Copilot",
        "Answer questions from enterprise documents and data, explain results, and support the follow-up work that people need.",
      ],
    ],
  },
  levels: {
    eyebrow: "Operating Levels",
    title: "Automate gradually within verified boundaries",
    description:
      "Start with detection and alerts, add human approval,\nand expand toward controlled automated execution.",
    items: [
      ["Detect", "Collect data, understand state, detect anomalies, and alert"],
      ["Decide", "Analyze causes, recommend action, and obtain approval"],
      ["Act", "Execute within approved boundaries, verify, and improve"],
    ],
  },
  deployment: {
    eyebrow: "Deployment",
    title: "Deploy to meet data and security requirements",
    description:
      "Choose edge processing, on-premise deployment,\nor a hybrid model connecting private and cloud systems.",
    items: [
      ["Edge", "Process near equipment to minimize latency and external data transfer"],
      [
        "On-Premise",
        "Operate sensitive data and AI models inside the organization’s security boundary",
      ],
      [
        "Hybrid",
        "Divide roles across edge, private systems, and cloud for security and scalability",
      ],
    ],
  },
  fit: {
    eyebrow: "Ideal Use Cases",
    title: "It suits organisations like these",
    description:
      "For organisations that want scattered data and AI services brought under one operating standard — and carried through to action.",
    items: [
      [
        "AI initiatives are fragmented across teams",
        "Teams run data and models differently and need\nshared standards and reusable structures",
      ],
      [
        "AI results do not lead to operational action",
        "Analysis exists, but approval, follow-up action, and\nresult verification are not connected",
      ],
      [
        "Critical decisions require human confirmation",
        "Safety, quality, and cost decisions require evidence\nand final approval by accountable people",
      ],
      [
        "Data cannot leave the security boundary",
        "Processing and deployment must comply with edge,\non-premise, or isolated-network policies",
      ],
    ],
  },
  backToTop: "Back to top",
} as const;
