export const solutionAgentq = {
  metadataTitle: "AgentQ · Enterprise Multi-Agent AI Platform",
  metadataDescription:
    "AgentQ lets specialist AI agents handle documents, speech, and databases in sequence and finish with reviewable documents and action plans.",
  hero: {
    eyebrow: "Enterprise Multi-Agent Platform",
    title: "AgentQ",
    description:
      "Specialist agents handle documents, speech and data,\npassing results on to a reviewable document and plan.",
    scroll: "SCROLL",
  },
  intro: {
    eyebrow: "Enterprise Multi-Agent Platform",
    title: "AgentQ",
    description:
      "Specialist agents handle documents, speech and data,\npassing results on to a reviewable document and plan.",
    dashboardAlt: "AgentQ specialist agent hub workspace",
  },
  overview: {
    eyebrow: "Overview",
    title: "One request, passed between specialists,\nfinished as a deliverable",
    description:
      "Ask through the portal and the right agents work through documents,\nknowledge and data in sequence — a workflow you can run again and again.",
    items: [
      [
        "A hub of specialist agents",
        "Knowledge search, OCR, database queries, analysis, translation, reports, and policy review in one place",
      ],
      [
        "Orchestration across agents",
        "Each step’s result passes to the next agent,\ncarrying multi-stage work through to the end",
      ],
      [
        "Evidence and security throughout",
        "DRM and OCR preparation, cited sources, permissions,\nclassification, and validation are built into the flow",
      ],
      [
        "Something you can review",
        "Not just an answer — reports, minutes, review notes, and analyses you can use in real work",
      ],
    ],
  },
  architecture: {
    eyebrow: "Features",
    title: "Connect the right specialist agent for every task",
    description:
      "Knowledge search, document creation, voice transcription, compliance review, data queries,\nand secure chat—all in one platform.",
    items: [
      {
        label: "RAG Knowledge Search",
        title: "Evidence-based knowledge search",
        description:
          "Search internal documents and policies in plain language,\nwith every answer linked to its evidence and source.",
        details: [
          ["Semantic search", "Find related documents and clauses even when wording differs"],
          [
            "Evidence and sources",
            "Show the original location and related documents with each answer",
          ],
          ["Scoped retrieval", "Only search material allowed by domain and classification"],
        ],
      },
      {
        label: "Standard Report",
        title: "Reports in your standard format",
        description:
          "Enter the essentials and AgentQ organises a first draft\nin the format your organisation already uses.",
        details: [
          ["Choose a template", "Standard formats for weekly results, surveys, and market reports"],
          ["Automatic structure", "Place results, schedules, and plans in the correct sections"],
          ["Review the draft", "Check and edit generated content before formal use"],
        ],
      },
      {
        label: "Meeting Intelligence",
        title: "Minutes from recorded speech",
        description:
          "Upload a recording and reference material to separate speakers,\nsummarise discussion, and identify follow-up work.",
        details: [
          ["Speech recognition", "STT and speaker separation turn each contribution into text"],
          ["Concise summary", "Separate topics, decisions, owners, and dates"],
          ["Finished minutes", "Apply attachments and the organisation’s standard format"],
        ],
      },
      {
        label: "Document Review",
        title: "Policy-led document pre-review",
        description:
          "Compare drafts and reports against internal rules automatically\nto flag likely breaches and missing information early.",
        details: [
          ["Preparation", "Read PDF, DOCX, HWP, and scanned documents"],
          ["Policy comparison", "Find and compare related clauses in selected guidance"],
          ["Classified findings", "Group risks and improvements by severity and evidence"],
        ],
      },
      {
        label: "Text2SQL Analytics",
        title: "Data queries and analysis in plain language",
        description:
          "Ask a business question without knowing SQL and receive\nthe right data as tables, charts, and explanation.",
        details: [
          ["Interpret the question", "Turn the requested subject and conditions into SQL"],
          ["Permission-aware query", "Search only databases and fields the user may access"],
          ["Visualise results", "Show conditions and results as tables, charts, and a summary"],
        ],
      },
      {
        label: "Secure LLM Chat",
        title: "Secure chat on a local LLM",
        description:
          "Keep sensitive questions and documents off external networks\nby processing them only on the internal local LLM.",
        details: [
          [
            "No conversation storage",
            "Use an isolated session without retaining questions or answers",
          ],
          [
            "No external connection",
            "Run all reasoning and document processing inside the network",
          ],
          [
            "No training use",
            "Never use conversations or referenced documents as model training data",
          ],
        ],
      },
    ],
  },
  pipeline: {
    eyebrow: "Runtime Pipeline",
    title: "From raw input to a result ready for review",
    description:
      "Prepare documents and data, retrieve evidence, reason and validate, then finish with approval and export.",
    steps: [
      {
        number: "1",
        title: "Work input",
        description: "Receive text, speech, documents, spreadsheets, and data-query requests",
      },
      {
        number: "2",
        title: "DRM and OCR",
        description: "Unlock and recognise protected or scanned files, then make them searchable",
      },
      {
        number: "3",
        title: "RAG retrieval",
        description:
          "Find relevant evidence and sources in permitted documents, policies, and vector databases",
      },
      {
        number: "4",
        title: "sLLM reasoning",
        description:
          "The internal model summarises and analyses for the task, then passes the result onward",
      },
      {
        number: "5",
        title: "Validation and security",
        description:
          "Check evidence match, confidence, personal data, and classification, requesting fixes where needed",
      },
      {
        number: "6",
        title: "Document, approve, export",
        description: "Produce the official output and send it onward after review and approval",
      },
    ],
    notes: [
      [
        "Results passed on automatically",
        "OCR, lookups, and analysis carry forward to the next agent without re-entry",
      ],
      [
        "Permissions held throughout",
        "Viewing scope and document classification apply from the first search to the final output",
      ],
    ],
  },
  workflows: {
    eyebrow: "Prototype Workflows",
    title: "Each agent takes its part, and the result comes together",
    description:
      "The prototype chains separate capabilities in order, producing work a person can then review.",
    items: [
      {
        label: "Document review · Appeal",
        title: "Appeal package processing",
        description:
          "Input — receive scans and attachments together\nChain — OCR → address normalisation → database lookup → policy search\nOutput — a review report draft with evidence and checkpoints",
      },
      {
        label: "Data validation · Policy review",
        title: "Suspicious transaction review",
        description:
          "Input — define transaction conditions and target data\nChain — database lookup → analysis → policy and law search → report\nOutput — a review document with anomalies, evidence, and follow-ups",
      },
    ],
  },
  fit: {
    eyebrow: "Ideal Use Cases",
    title: "Where it makes the most difference",
    description:
      "For work where documents, data, and rules are tangled together,\nand the output needs both evidence and control.",
    items: [
      [
        "Lots of documents,\nno two alike",
        "Protected files, scans, and recordings need OCR and STT\nbefore they can be searched, summarised, and reviewed",
      ],
      [
        "Work that must cite\nthe rule it rests on",
        "Find internal rules, laws, and guidance, record the source,\nand compare it with the document",
      ],
      [
        "Repeated data queries\nand analysis",
        "Query databases and Excel or CSV in plain language, then produce statistics, outlier checks, and charts",
      ],
      [
        "Multi-step work\nsomeone retypes",
        "Join OCR, address normalisation, data lookup, rule search, and reporting across several agents",
      ],
      [
        "Outputs that must become\nofficial documents",
        "Write analysis and evidence into reports, minutes, or review notes, then put them through approval",
      ],
      [
        "Restricted environments\nthat need control",
        "Run an in-house sLLM and knowledge base with consistent\npermissions, classification, and usage records",
      ],
    ],
  },
  backToTop: "Back to top",
} as const;
