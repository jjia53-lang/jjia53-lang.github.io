import type { ProjectCaseStudy } from "@/types/content";

export const jimuClawCaseStudy: ProjectCaseStudy = {
  slug: "jimu-claw",
  title: "JIMU Claw",
  status: "In Development",
  coverImage: "/projects/jimu-claw-cover.png",
  coverAlt: "Cover visual for JIMU Claw enterprise AI knowledge product",
  overview:
    "A self-initiated AI product prototype for ERP training and consulting knowledge, testing two paths—RAG and NL2SQL—with control built into the workflow.",
  readingTime: "About 70 seconds",
  context: {
    title: "Context",
    body:
      "ERP knowledge is fragmented across SOPs, policies, permissions, module references, test assets, and project documents. Search misses business meaning, while generic model answers often lack source and result checks.",
  },
  role: {
    title: "Role",
    body:
      "Sole initiator and prototype designer, responsible for problem framing, tool selection, workflow assembly, and validation design. There is no client sponsor, delivery team, or production-operations scope.",
  },
  action: {
    title: "Action",
    items: [
      "Built RAG retrieval and process-Q&A paths with Dify and WeKnora.",
      "Explored NL2SQL with DB-GPT, SQLite, and Cursor from language parsing through query and explanation.",
      "Defined three controls—context, prompt, and output validation—and cross-checked flows with Coze and Codex.",
    ],
  },
  result: {
    title: "Result",
    items: [
      "Produced a two-path prototype framework and a three-stage output-control SOP.",
      "This remains an in-development prototype: no production deployment, real-user adoption, accuracy benchmark, time savings, or commercial impact is claimed.",
    ],
  },
  evidence: {
    title: "Evidence",
    items: [
      "2 prototype paths — RAG knowledge/process Q&A and NL2SQL data Q&A.",
      "3 control points — context, prompt, and output validation.",
      "6 knowledge-object types — SOPs, policies, permissions, module knowledge, test assets, and project documents.",
      "7 tools evaluated — Dify, WeKnora, DB-GPT, SQLite, Cursor, Coze, and Codex.",
    ],
  },
  personalBoundary:
    "Personal boundary: This is an individual learning and product-exploration project. The evidence shows prototype scope and validation work—not enterprise deployment, model training, production reliability, or realized business impact.",
  positioning:
    "Knowledge governance, process Q&A, and NL2SQL for ERP training and consulting.",
  myRole: {
    title: "Product focus",
    body:
      "Organizes SOPs, policies, permissions, module knowledge, test assets, and project documents into searchable, conversational, and queryable knowledge and data services.",
  },
  coreFeatures: [
    "Core business-scenario knowledge retrieval",
    "Business process Q&A",
    "Data Q&A and Natural Language to SQL",
    "SOP, policy, and permission governance",
    "Module knowledge, test asset, and project-document governance",
    "Context, prompt, and output-validation SOP",
  ],
  technologies: ["Dify", "WeKnora", "DB-GPT", "SQLite", "Cursor", "Coze", "Codex"],
  keyActivities: {
    title: "Core capabilities",
    items: [
      "Studied Transformer and Attention fundamentals, then used Dify and WeKnora to prototype RAG retrieval and business-process Q&A.",
      "Combined DB-GPT, SQLite, and Cursor to explore NL2SQL from natural-language parsing through data retrieval and result explanation.",
      "Created SOPs for context management, prompt design, and output validation to improve control over knowledge and data answers.",
      "Used Coze and Codex for cross-validation across enterprise knowledge and data-question paths.",
    ],
  },
  capabilitiesDemonstrated: {
    title: "Capabilities Demonstrated",
    items: [
      "AI Product",
      "Enterprise Knowledge",
      "RAG",
      "Natural Language to SQL",
      "ERP Training",
      "Context Management",
      "Prompt Design",
      "Output Validation",
    ],
  },
  confidentialityNotice:
    "Confidentiality: Validation uses public, synthetic, or sanitized samples only. No client production systems, documents, business data, credentials, permissions, or configurations are uploaded; future demo assets require de-identification and manual review.",
  stats: [
    { label: "Prototype paths", value: "2" },
    { label: "Control points", value: "3" },
    { label: "Knowledge objects", value: "6" },
    { label: "Tools evaluated", value: "7" },
  ],
  demoUrl: null,
  githubUrl: null,
  demoLabel: "Live demo",
  githubLabel: "GitHub",
  deliverableImages: [],
};
