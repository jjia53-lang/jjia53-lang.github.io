import type { AboutContent } from "@/types/content";

export const about: AboutContent = {
  eyebrow: "About",
  title: "An economics student who learned enterprise systems on real projects",
  paragraphs: [
    "I study Economics with a Data Science minor at UW–Madison. Along the way I taught myself SAP S/4HANA FICO, MM, Group Reporting and MDG, and joined SAP programs at Lenovo, TSI and Foshan Lighting as a freelance / contract consultant. I'm now on a project for a European client at MHC.",
    "I usually sit between business and systems: taking the rules of finance, operations, tax and IT and turning them into something people can decide on, execute and track.",
  ],
  principlesTitle: "How I work",
  evidenceLabel: "Where it shows",
  principles: [
    {
      id: "one-view",
      title: "Put everything in one view first",
      body: "Before debating solutions, make owners, dependencies, deadlines and versions visible.",
      evidence: "ROCI matrix and requirement log at Foshan Lighting",
    },
    {
      id: "baseline",
      title: "Use the standard as the baseline",
      body: "Confirm the global standard first, then work through local differences one by one.",
      evidence: "Fit-to-standard across TSI's four regions",
    },
    {
      id: "tooling",
      title: "Turn repeated work into a tool",
      body: "Repetitive, high-volume work becomes a reusable workflow — with a human review step.",
      evidence: "RAG workflow for TSI manuals; local knowledge base at Foshan Lighting",
    },
  ],
  facts: [
    { label: "Looking for", value: "Management consulting · Digital transformation · ERP / SAP consulting · Enterprise AI & data analytics" },
    { label: "Location", value: "Open to relocation" },
    { label: "Languages", value: "Mandarin (native) · English (fluent for cross-border meetings and documentation)" },
  ],
};
