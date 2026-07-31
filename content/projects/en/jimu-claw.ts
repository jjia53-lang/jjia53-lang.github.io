import type { ProjectCaseStudy } from "@/types/content";

export const jimuClawCaseStudy: ProjectCaseStudy = {
  slug: "jimu-claw",
  title: "JIMU Claw",
  status: "In Development",
  coverImage: "/projects/jimu-claw-cover.png",
  coverAlt: "Cover visual for JIMU Claw enterprise AI knowledge product",
  overview:
    "A knowledge-governance and natural-language data prototype for ERP training and consulting, focused on scenario retrieval, process Q&A, data Q&A, and controlled AI workflows from context input through result validation.",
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
    "This is a personal exploration project. It presents direction and capability structure only, with no client confidential data.",
  demoUrl: null,
  githubUrl: null,
  demoLabel: "Live demo",
  githubLabel: "GitHub",
  deliverableImages: [],
};
