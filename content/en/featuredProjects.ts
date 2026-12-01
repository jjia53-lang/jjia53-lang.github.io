import type { FeaturedProjectsContent } from "@/types/content";

export const featuredProjects: FeaturedProjectsContent = {
  eyebrow: "Case studies",
  title: "Case studies",
  description:
    "One client program, one personal prototype, one group simulation. Each case says what I did and what belongs to the team.",
  viewAllLabel: "All case studies",
  viewAllHref: "/en/projects/",
  viewCaseStudyLabel: "Read case",
  roleLabel: "My role: ",
  items: [
    {
      slug: "sap-s4hana",
      title: "Foshan Lighting SAP S/4HANA Upgrade & Digital Roadmap",
      kind: "client",
      kindLabel: "Client program · Team output",
      status: "Ongoing",
      period: "Jun 2026 — Present",
      role: "PMO assistant: cadence, trackers and review inputs",
      summary:
        "Requirements kept shifting across many teams. With one shared log and TOGAF's four domains, I helped the team narrow 701 requirements to 23 priority scenarios.",
      tags: ["PMO", "ROCI", "TOGAF 4A", "Clean Core"],
      diagram: "fsl-governance",
    },
    {
      slug: "jimu-claw",
      title: "JIMU Claw",
      kind: "prototype",
      kindLabel: "Personal project · Prototype in progress",
      status: "In progress",
      period: "May 2026 — Present",
      role: "Initiator and prototype designer",
      summary:
        "An AI prototype for ERP knowledge: RAG for knowledge questions, NL2SQL for data questions, and three controls on answer quality.",
      tags: ["RAG", "NL2SQL", "Dify", "DB-GPT"],
      diagram: "jimu-architecture",
    },
    {
      slug: "sap-e2e-simulation",
      title: "SAP End-to-End Business Simulation",
      kind: "simulation",
      kindLabel: "Simulation · Group project",
      role: "Process design and finance logic",
      summary:
        "A group project: a two-entity structure (Beijing and Shanghai) built in SAP, run end to end from procurement to financial close.",
      tags: ["SAP", "Process design", "Intercompany", "Costing"],
      diagram: "sap-e2e",
    },
  ],
};
