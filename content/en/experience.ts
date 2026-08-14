import type { ExperienceContent } from "@/types/content";

export const experience: ExperienceContent = {
  eyebrow: "Experience",
  title: "Professional experience",
  description:
    "Focused on project context, role scope, key contributions, and measurable outcomes.",
  viewAllLabel: "View full experience",
  viewAllHref: "/en/experience/",
  expandLabel: "Show more",
  collapseLabel: "Show less",
  homepagePreviewCount: 3,
  items: [
    {
      id: "eviden",
      organization: "Eviden (Atos Group), China",
      clientName: "Foshan Electrical and Lighting (FSL)",
      role: "Consultant (Freelance / Contract) · Management Consulting PMO",
      project: "SAP S/4HANA Upgrade & Digital Transformation Planning",
      period: "Jun 2026 — Present",
      location: "Foshan",
      background:
        "Independent consultant on Foshan Lighting’s SAP S/4HANA upgrade and digital transformation planning program, supporting governance, architecture topics, and solution analysis across a 12-person consulting team and seven client functions.",
      roleSummary:
        "Owned PMO cadence and information governance, directly coordinated eight consultants, and converted progress, risks, decisions, and next steps into executive materials and accountable actions.",
      highlights: [
        "Used a ROCI (Responsible–Owner–Consulted–Informed) matrix to clarify decision rights and ownership, supported by Gantt, issue, requirement, and deliverable trackers covering dependencies, deadlines, and risks.",
        "Organized daily reviews and supported weekly program-director and biweekly client-management communication, translating status and decisions into executive-ready materials.",
        "Applied a TOGAF 4A lens to map 742 research issues across business, data, application, and technology architecture, prioritizing them into 20 management-improvement and digital-transformation topics.",
        "Applied Clean Core principles to seven functional process areas and MES / WMS / PLM integration needs; independently learned Group Reporting and MDG and helped resolve 56 related requirements.",
        "Researched Migration Cockpit, MDG DQM / Consolidation, Rule Mining, and controlled text classification; created a project AI usage SOP and local knowledge base for terminology and transcript validation.",
      ],
      tags: ["PMO", "TOGAF 4A", "SAP S/4HANA", "Clean Core", "Group Reporting", "MDG"],
    },
    {
      id: "tci",
      organization: "TSI Group Co., Ltd.",
      role: "Implementation Consultant (Freelance / Contract) · Digital Adoption & SAP FICO",
      project: "Global Digital Transformation Program",
      period: "Dec 2025 — May 2026",
      location: "Cross-regional remote",
      background:
        "Supported a global digital transformation program across Australia, the United States, Hong Kong, and Thailand, aligning global standards with local requirements in a cross-time-zone environment.",
      roleSummary:
        "Used global standard processes as the baseline for localization, coordinating finance, operations, and IT stakeholders in English across requirements, testing, master data, documentation, and issue closure.",
      highlights: [
        "Applied Greenfield / fit-to-standard thinking to identify localization gaps and support requirement confirmation, solution alignment, and go-live readiness.",
        "Coordinated 30+ UAT scenarios covering general-ledger posting, internal settlement, WIP, inventory valuation, and cost settlement, while supporting architecture changes and mapping for 10+ cost / profit centers.",
        "Authored operating manuals for the United States, Australia, Thailand, and Hong Kong and built a knowledge-base RAG and content-validation workflow for scalable training-material generation and review.",
      ],
      tags: ["SAP FICO", "Global Rollout", "Fit-to-standard", "UAT", "RAG"],
    },
    {
      id: "lenovo",
      organization: "Lenovo Group Limited",
      role: "Implementation Consultant (Freelance / Contract) · Finance Digitalization & SAP FICO",
      project: "North America SAP S/4 Upgrade",
      period: "Jun 2025 — Sep 2025",
      location: "Beijing HQ",
      background:
        "Supported Lenovo’s North America SAP S/4 upgrade, focusing on multi-entity intercompany rules, internal cost allocation, and finance readiness for a new plant.",
      roleSummary:
        "Worked across business, tax, finance, IT, and ICA teams to translate operational and U.S. tax requirements into allocation logic, data definitions, configuration rules, and risk checks.",
      highlights: [
        "Mapped 10+ intercompany transaction and internal cost-allocation scenarios and aligned rules for the Inter-company Allocation platform with U.S. tax requirements.",
        "Analyzed warranty-cost ownership, profit recognition, and internal transactions for a new Saudi plant; consolidated investment budgets in Excel and supported costing, scenario analysis, system testing, and risk review.",
      ],
      tags: ["SAP FICO", "Inter-company Allocation", "Financial Analysis", "Excel"],
    },
    {
      id: "siemens",
      organization: "Siemens Factory Automation Engineering Co., Ltd.",
      role: "Design & Business Operations Intern",
      project: "Enterprise Expert Content Program",
      period: "Jun 2024 — Sep 2024",
      location: "Beijing",
      background:
        "Supported scheduling, cross-team coordination, campaign execution, data review, and content-process improvement for an enterprise expert-content program.",
      roleSummary:
        "Standardized planning, approval, publishing, and review steps to improve reach and operating efficiency.",
      highlights: [
        "The platform surpassed 800K cumulative views during the internship, up approximately 40% year over year.",
        "Reduced content preparation cycle time by approximately 25%, supported 10+ virtual events, and contributed to an approximately 20% increase in engagement.",
      ],
      tags: ["Content Operations", "Analytics", "Events"],
    },
  ],
};
