export const solutionQdata = {
  metadataTitle: "QData · AI-Ready Data Platform",
  metadataDescription:
    "QData connects structured, unstructured, time-series, and document data and prepares it for RAG, CAG, TAG, and predictive AI.",
  hero: {
    eyebrow: "AI-Ready Data Platform",
    title: "QData",
    description:
      "Connect structured, unstructured, time-series, and document data,\nthen prepare it for RAG, CAG, TAG, and predictive AI.",
    scroll: "SCROLL",
  },
  intro: {
    eyebrow: "AI-Ready Data Platform",
    title: "QData",
    description:
      "Structured, unstructured and document data connected —\nshaped for RAG, CAG and TAG based AI to use.",
    dashboardAlt: "QData document processing and data operations dashboard",
    cards: [
      [
        "Pipeline",
        "Connect controllers, instruments, and operational systems through standard connectors, with edge buffering that prevents data loss during outages.",
        "standard connectors",
      ],
      [
        "Unstructured Processing",
        "Organize documents containing tables and drawings into meaningful units, then turn them into searchable data with OCR and speech recognition.",
        "searchable data",
      ],
      [
        "Semantic Knowledge",
        "Unify names and units with a shared data model and terminology while supporting relationships and semantic search.",
        "shared data model and terminology",
      ],
      [
        "Data and Model Operations",
        "Track data quality and change history, retraining and validating AI models when the underlying data changes.",
        "data quality and change history",
      ],
    ],
  },
  overview: {
    eyebrow: "Overview",
    title: "Data piled up in different formats and to different rules,\nbrought together",
    description:
      "QData connects what is scattered across systems and teams, and puts it in a form analysis and AI can work with.",
    items: [
      [
        "Collection and integration",
        "PLC, sensors, MES and ERP connected, with differing\nprotocols and formats turned into one common input",
      ],
      [
        "Format and meaning standardised",
        "Names, units and relationships that differ by machine,\nbrought to one standard",
      ],
      [
        "Building AI-ready data",
        "Shaped for document retrieval (RAG, CAG),\ndata querying (TAG) and predictive models",
      ],
      [
        "Analysis and services",
        "Dashboards and live queries,\nready for QFactory and AgentQ to use",
      ],
    ],
  },
  pipeline: {
    eyebrow: "Architecture",
    title: "How the data becomes usable by AI",
    description:
      "Scattered sources are connected, refined through six steps, shaped for their purpose, and carried on into services.",
    source: {
      number: "1",
      title: "Data Sources",
      subtitle: "Data already available across the organization",
      items: [
        ["Structured Data", "ERP · MES · DB · CSV · API"],
        ["Unstructured Data", "PDF · DOCX · PPT · Email"],
        ["Industrial Data", "PLC · Sensors · Time Series · Video"],
        ["Knowledge Data", "Manuals · Reports · Standards · History"],
      ],
    },
    core: {
      number: "2",
      title: "QData Core Pipeline",
      subtitle: "Six steps that turn industrial data into AI-ready data",
      items: [
        ["Connect", "Collect from multiple sources"],
        ["Parse", "Analyze formats and extract structure"],
        ["Clean", "Remove duplicates and repair errors and gaps"],
        ["Standardize", "Align schemas and measurement units"],
        ["Contextualize", "Add domain context and relationships"],
        ["Ready", "Deliver consistent, contextualized data"],
      ],
      footnote: "Quality + consistency + context → optimized for AI",
    },
    engine: {
      number: "3",
      title: "AI Data Engine",
      subtitle: "Generate purpose-built data from one foundation",
      items: [
        ["RAG Ready", "Data optimized for retrieval and evidence"],
        ["CAG Ready", "Context optimized for repeated reference"],
        ["TAG Ready", "Structured data for exploration and aggregation"],
      ],
    },
    outputs: {
      number: "4",
      title: "AI-Ready Data Outputs",
      subtitle: "Generate purpose-built data from one foundation",
      items: [
        ["Knowledge Data", "Evidence-oriented retrieval data"],
        ["Context Data", "Domain context · policies · manuals · rules"],
        ["Structured AI Data", "Tables · semantic schemas · features"],
        ["Training Data", "Instructions · Q&A · fine-tuning datasets"],
      ],
    },
    applications: {
      number: "5",
      title: "AI Applications",
      subtitle: "Connect search, recommendation, learning, and operations",
      items: [
        ["LLM · sLLM", "Commercial APIs and on-premise small models"],
        ["AI Agents", "Answer with evidence and take action"],
        ["Predictive Models", "Anomaly, demand, and quality prediction"],
        ["Cubeon", "Connect decisions to approval and execution"],
      ],
    },
  },
  features: {
    eyebrow: "Features",
    title: "What turns data into an asset",
    description: "Every step from collected data to findable knowledge, managed in one place.",
    items: [
      {
        title: "Processing Status",
        description: "Track every document from initial analysis through search availability.",
        imageAlt: "QData document processing status screen",
        details: [
          ["Stage Status", "Track analysis, chunking, and semantic conversion by document"],
          ["Change Detection", "Automatically reflect additions, updates, and removals"],
          ["Privacy Flags", "Mark documents containing sensitive information"],
        ],
      },
      {
        title: "Search Unit Optimization",
        description:
          "Document splitting changes retrieval quality. Evaluate each result with measurable indicators.",
        imageAlt: "QData search unit quality analysis screen",
        details: [
          ["Quality Metrics", "Check length, symbols, duplication, and semantic completeness"],
          ["Document Diagnostics", "Classify threshold violations as caution or warning"],
          ["Chunking Rules", "Manage size, overlap, and splitting methods globally"],
        ],
      },
      {
        title: "Vector Quality Validation",
        description:
          "After turning text into searchable vectors, continuously monitor throughput, latency, and indexing.",
        imageAlt: "QData vector processing and index quality screen",
        details: [
          ["Model Status", "Compare vector dimensions, throughput, and latency"],
          ["Index Status", "Review collections, disk usage, and index types"],
          ["Reranking Review", "Compare candidates for improved retrieval quality"],
        ],
      },
      {
        title: "Failed Document Recovery",
        description:
          "Find documents halted by encryption or size limits and process them again automatically or manually.",
        imageAlt: "QData failed document recovery screen",
        details: [
          ["Failure Stage", "Record whether analysis, chunking, or conversion stopped"],
          ["Automatic Retry", "Manage the queue by retry count and priority"],
          ["Manual Branch", "Notify an owner when automatic recovery is unavailable"],
        ],
      },
      {
        title: "Role-Based Access Control",
        description:
          "Limit the documents AI can reference by user role and safely mask personal information.",
        imageAlt: "QData permissions and privacy management screen",
        details: [
          ["Folder Permissions", "Set organization-wide, departmental, or limited visibility"],
          ["Privacy Masking", "Identify and mask sensitive fields"],
          ["Processing Status", "Review chunk counts and status by document"],
        ],
      },
    ],
  },
  standards: {
    eyebrow: "Standards & Governance",
    title: "Built on the standards the industry already uses",
    description:
      "Designed with reference to industrial interoperability standards and established data management practice.",
    items: [
      [
        "Interoperability Standards",
        "Use OPC UA and ISA-95 to integrate heterogeneous equipment data",
      ],
      ["Data Governance", "Track source and trust through catalogs, lineage, and quality rules"],
      ["Granular Access", "Apply data- and query-level permissions with audit logs"],
      [
        "Industrial Interoperability",
        "Align equipment semantics with international standard models",
      ],
      ["Quality Rules", "Automate missing, anomalous, and duplicate data validation"],
      ["Open Catalog", "Catalog data assets for reuse across the organization"],
    ],
  },
  fit: {
    eyebrow: "Ideal Use Cases",
    title: "It suits organisations like these",
    description: "For organisations whose data is too scattered to start with AI at all.",
    items: [
      [
        "Manufacturers blocked by data cleanup",
        "Teams that repeat cleansing because tags and units differ between lines, leaving little time to improve models.",
      ],
      [
        "Operations with separated networks",
        "Environments where equipment and business data are disconnected, making root-cause analysis difficult.",
      ],
      [
        "Organizations with scattered technical documents",
        "Teams unable to quickly find evidence across standards, inspection logs, and equipment manuals.",
      ],
      [
        "Institutions with isolated-network requirements",
        "Public and energy environments that must standardize and use data without sending it outside.",
      ],
    ],
  },
  backToTop: "Back to top",
} as const;
