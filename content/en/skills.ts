import type { SkillsContent } from "@/types/content";

export const skills: SkillsContent = {
  eyebrow: "Skills",
  title: "Skills and where they were used",
  description:
    "Only what I've actually used. Color marks show depth; open any item to see where it was applied.",
  levelLegend: "Depth",
  levelLabels: {
    practice: "Used on client work",
    prototype: "Used in a prototype / simulation",
    working: "Working knowledge",
  },
  samplesLabel: "Work samples",
  groups: [
    {
      id: "consulting",
      title: "Consulting methods & governance",
      items: [
        {
          id: "pmo",
          name: "PMO governance · ROCI",
          level: "practice",
          evidence: "Foshan Lighting: ownership matrix, Gantt plan, issue / requirement / deliverable logs, daily reviews and executive reporting.",
          links: [{ label: "Foshan Lighting case", href: "/en/projects/sap-s4hana/" }],
        },
        {
          id: "togaf",
          name: "TOGAF 4A · Clean Core",
          level: "practice",
          evidence: "Foshan Lighting: classifying requirements across business, data, application and technology; scoping MES / WMS / PLM integration under Clean Core.",
          links: [{ label: "Foshan Lighting case", href: "/en/projects/sap-s4hana/" }],
        },
        {
          id: "fit-to-standard",
          name: "Fit-to-standard · As-Is / To-Be",
          level: "practice",
          evidence: "TSI: identifying localization gaps in four regions against the global standard process.",
        },
        {
          id: "uat",
          name: "UAT planning & defect closure",
          level: "practice",
          evidence: "TSI: 30+ finance UAT scenarios across GL, internal settlement, WIP, inventory valuation and cost settlement.",
        },
      ],
    },
    {
      id: "sap",
      title: "SAP & business systems",
      items: [
        {
          id: "sap-fico",
          name: "SAP FICO",
          level: "practice",
          evidence: "Lenovo: intercompany and cost-allocation rules. TSI: finance UAT and mapping of 10+ cost / profit centers.",
        },
        {
          id: "sap-gr-mdg",
          name: "Group Reporting · MDG",
          level: "practice",
          evidence: "Self-taught, then applied to group-finance and master-data requirements at Foshan Lighting; researched MDG DQM / Consolidation for migration.",
        },
        {
          id: "sap-e2e",
          name: "End-to-end processes (procure → close)",
          level: "prototype",
          evidence: "Group simulation, hands-on in SAP: two-entity structure, intercompany transactions and month-end close.",
          links: [{ label: "Simulation case", href: "/en/projects/sap-e2e-simulation/" }],
        },
        {
          id: "sap-modules",
          name: "MM / SD / PP / QM / EWM",
          level: "working",
          evidence: "Exposure on projects to understand cross-module flows and integration needs — not claimed as standalone implementation skills.",
        },
      ],
    },
    {
      id: "data",
      title: "Data analysis & enterprise AI",
      items: [
        {
          id: "excel",
          name: "Excel modeling & analysis",
          level: "practice",
          evidence: "Lenovo: investment budget, cost estimates and scenario analysis for a new plant; project trackers and KPI follow-up.",
        },
        {
          id: "tableau",
          name: "Tableau",
          level: "prototype",
          evidence: "Three dashboards on ERP adoption and labour productivity in Europe (Country & Time / Size & Industry / ERP and Productivity), using Eurostat public data.",
          links: [{ label: "Visualization", href: "/en/#tableau" }],
        },
        {
          id: "sql",
          name: "SQL",
          level: "prototype",
          evidence: "JIMU Claw: natural-language-to-SQL prototype on SQLite, generating and checking queries.",
          links: [{ label: "JIMU Claw", href: "/en/projects/jimu-claw/" }],
        },
        {
          id: "python",
          name: "Python · Pandas",
          level: "working",
          evidence: "Data cleaning and merging; Data Science minor coursework.",
        },
        {
          id: "rag",
          name: "RAG knowledge bases · NL2SQL",
          level: "prototype",
          evidence: "Prototypes in Dify, WeKnora and DB-GPT; the RAG + validation workflow for TSI's regional manuals.",
          links: [{ label: "JIMU Claw", href: "/en/projects/jimu-claw/" }],
        },
      ],
    },
    {
      id: "communication",
      title: "Communication & delivery materials",
      items: [
        {
          id: "ppt",
          name: "PowerPoint for executives",
          level: "practice",
          evidence: "Foshan Lighting: weekly and biweekly management updates on progress, risks, decisions and next steps.",
        },
        {
          id: "docs",
          name: "User manuals · SOPs",
          level: "practice",
          evidence: "TSI: manuals for the U.S., Australia, Thailand and Hong Kong. Foshan Lighting: project AI-use SOP.",
        },
        {
          id: "visio",
          name: "Visio process maps",
          level: "working",
          evidence: "Process and swimlane diagrams for process walkthroughs and project communication.",
        },
        {
          id: "english",
          name: "Working in English",
          level: "practice",
          evidence: "TSI global rollout: cross-border meetings, documentation and issue closure in English.",
        },
      ],
    },
  ],
};
