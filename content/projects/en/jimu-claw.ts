import type { ProjectCaseStudy } from "@/types/content";

export const jimuClawCaseStudy: ProjectCaseStudy = {
  slug: "jimu-claw",
  title: "JIMU Claw",
  kind: "prototype",
  kindLabel: "Personal project · Prototype in progress",
  status: "In progress",
  overview:
    "An enterprise AI prototype for ERP training and consulting knowledge: RAG answers knowledge and process questions, NL2SQL answers business-data questions, and controllability is designed into the workflow from the start.",
  snapshot: {
    problem: "ERP knowledge is scattered, generic models lack sources, and NL→SQL often gets the query or definitions wrong.",
    role: "Initiator: defined the problem, built dual-path prototypes and an output-control SOP.",
    result: "A RAG + NL2SQL framework with three control points; not deployed, so no business-impact metrics.",
  },
  facts: [
    { label: "Timeline", value: "May 2026 — Present" },
    { label: "My role", value: "Initiator and prototype designer" },
    { label: "Status", value: "Prototype in progress; not deployed, no real users" },
    { label: "Tools", value: "Dify · WeKnora · DB-GPT · SQLite · Cursor" },
  ],
  statsTitle: "Prototype scope (not performance metrics)",
  stats: [
    { value: "3", label: "Core use cases", note: "Knowledge search · process Q&A · data questions" },
    { value: "2", label: "Prototype paths", note: "RAG and NL2SQL" },
    { value: "3", label: "Control points", note: "Context · prompt · output check" },
    { value: "6", label: "Knowledge object types" },
  ],
  diagram: {
    key: "jimu-architecture",
    title: "Two prototype paths, three control points",
    caption:
      "Architecture sketch: knowledge questions go through RAG and return sources; data questions go through NL2SQL. Both share the same context, prompt and output-check controls. Only public, fictional or anonymized samples are used.",
    labels: {
      laneA: "Knowledge Q&A · RAG",
      a1: "Knowledge objects",
      a1sub: "SOPs · policies · permissions · module notes · test cases · project docs",
      a2: "Retrieval",
      a2sub: "Dify · WeKnora",
      a3: "Answer with sources",
      laneB: "Data questions · NL2SQL",
      b1: "Question in plain language",
      b2: "Generate SQL",
      b2sub: "DB-GPT",
      b3: "Query & explain",
      b3sub: "SQLite",
      controls: "Control points",
      k1: "Context management",
      k2: "Prompt design",
      k3: "Output check",
      cross: "Cross-checked in Coze · Codex",
      status: "Prototype · not deployed",
    },
  },
  sections: [
    {
      id: "background",
      title: "Background",
      body:
        "ERP project knowledge is spread across SOPs, policies, permission notes, module material, test cases and project documents, while business-data questions depend on someone who can write SQL. This project continues what I did at TSI (a RAG workflow for training manuals) and Foshan Lighting (a local knowledge base), as a standalone prototype I can test repeatedly.",
    },
    {
      id: "problem",
      title: "Problem",
      items: [
        "Keyword search misses business meaning — the same process has different names in different documents.",
        "General-purpose LLM answers come without sources, so it is hard to judge whether to trust them.",
        "Natural-language data questions risk wrong SQL and inconsistent metric definitions.",
      ],
    },
    {
      id: "role",
      title: "My role",
      body:
        "Initiator and prototype designer: I defined the problem, chose the tools, built the workflows and set up the validation approach on my own.",
      note: "Boundary: personal learning and product exploration — no client, delivery team or production operations.",
    },
    {
      id: "method",
      title: "Method",
      items: [
        "Studied Transformer / attention fundamentals before choosing tools.",
        "Split questions into three use cases — knowledge search, process Q&A and business-data questions — and tested each.",
        "Built two independent paths: RAG (Dify, WeKnora) and NL2SQL (DB-GPT, SQLite).",
        "Cross-checked behavior across tools such as Coze and Codex.",
      ],
    },
    {
      id: "actions",
      title: "Key actions",
      items: [
        "Organized six content types — SOPs, policies, permissions, module knowledge, test material and project documents — into searchable, maintainable knowledge objects.",
        "Built RAG retrieval and process Q&A with Dify and WeKnora, separating knowledge objects, retrieval and answer checks.",
        "Built the data-question flow with DB-GPT, SQLite and Cursor: parsing the question, generating SQL and explaining results.",
        "Wrote a three-part SOP for context management, prompt design and output checks.",
      ],
    },
    {
      id: "deliverables",
      title: "Deliverables",
      items: [
        "Two-path prototype covering knowledge Q&A and data questions",
        "Context / prompt / output-check SOP",
        "Organizing rules for six types of knowledge objects",
      ],
    },
    {
      id: "result",
      title: "Current result",
      body:
        "A two-path prototype framework and an output-control SOP are in place. The prototype is not deployed and has no real users, accuracy figures, time savings or revenue, so no business impact is reported here.",
    },
    {
      id: "reflection",
      title: "Reflection & next step",
      items: [
        "At prototype stage, the hard part is how knowledge objects are split and how sources are kept — not only which model to use.",
        "Next I need a fixed set of test questions to compare answer quality across paths before deciding on a public demo.",
      ],
    },
  ],
  tools: ["Dify", "WeKnora", "DB-GPT", "SQLite", "Cursor", "Coze", "Codex"],
  boundary:
    "Personal prototype. The numbers describe prototype scope and validation steps — not enterprise deployment, model training, production stability or realized business value.",
  confidentiality:
    "Uses only public, fictional or anonymized samples. Not connected to any client system; no client documents, data, accounts, permissions or configuration are uploaded.",
  demoUrl: null,
  githubUrl: null,
};
