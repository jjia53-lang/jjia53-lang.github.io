import type { ExperienceContent } from "@/types/content";

export const experience: ExperienceContent = {
  eyebrow: "Experience",
  title: "Projects and internship",
  description: "Timeline summary. Open a company name for its case study; full contributions are on the experience page.",
  pageTitle: "Experience",
  pageDescription:
    "A project for a European client at MHC, three SAP programs (freelance / contract) and a Siemens internship — context, my responsibilities, key work and scope.",
  viewAllLabel: "Full experience",
  viewAllHref: "/en/experience/",
  caseLinkLabel: "Read the case study",
  backgroundLabel: "Context",
  contributionsLabel: "What I did",
  items: [
    {
      id: "mhc",
      organization: "MHC Information Technology (Shanghai) Co., Ltd.",
      role: "Junior Consultant (Freelance)",
      project: "Client project: a European client",
      period: "Oct 2026 — Present",
      summary:
        "Client project: a European client.",
      highlights: [
        "P2P current state: Mapped the current Procure-to-Pay (P2P) process and summarized its pain points.",
        "Master-data sampling: Prepared the sampling plan for material, supplier and purchase-price master data to set a data-quality baseline.",
        "Access governance and segregation of duties (SoD): Contributed to the review of access governance and SoD, and summarized the issues found.",
        "GDPR data compliance: Drafted the project's data handling plan to support GDPR preparation for Europe-to-China data transfers.",
        "Pre-sales OTC discovery: Prepared the pre-sales Order-to-Cash (OTC) review, producing an issue list and a research framework.",
      ],
    },
    {
      id: "eviden",
      organization: "Eviden (Atos Group), China",
      role: "Junior Consultant · PMO Assistant",
      employment: "Freelance / Contract",
      project: "Foshan Lighting SAP S/4HANA Upgrade & Digital Roadmap",
      period: "Jun 2026 — Sep 2026",
      location: "Foshan",
      summary:
        "During blueprint planning — a ~12-person consulting team working with seven client functions — I run PMO cadence and information governance and coordinate eight consultants directly.",
      background:
        "Foshan Electrical and Lighting (FSL) is upgrading to SAP S/4HANA alongside a digital roadmap. The program is in blueprint planning, with requirements coming from many business and technology teams and changing across versions.",
      highlights: [
        "Clarified decision rights with a ROCI (Responsible–Owner–Consulted–Informed) matrix and maintained the Gantt plan plus issue, requirement and deliverable logs covering dependencies, deadlines and risks.",
        "Ran daily reviews and supported weekly program-director and biweekly client-management meetings, distilling progress, risks, pending decisions and next steps into executive materials.",
        "Applied a TOGAF 4A lens to help classify blueprint requirements across business, data, application and technology domains for deduplication, review and traceability; the team consolidated 742 interview findings into 20 initiatives.",
        "Used Clean Core as a constraint while supporting analysis of core processes and MES / WMS / PLM integration needs.",
        "Researched Migration Cockpit, MDG DQM / Consolidation, Rule Mining and controlled text classification; wrote the project's AI-use SOP and built a local knowledge base to check terminology, meaning and speaker identification in meeting records.",
      ],
      evidence: [
        { value: "8", label: "Consultants coordinated" },
        { value: "7", label: "Client functions in parallel" },
        { value: "742→20", label: "Interview findings → initiatives (team)" },
      ],
      tags: ["PMO", "ROCI", "TOGAF 4A", "Clean Core", "SAP S/4HANA", "MDG"],
      caseHref: "/en/projects/sap-s4hana/",
    },
    {
      id: "tsi",
      organization: "TSI Group Co., Ltd.",
      role: "Junior Implementation Consultant · Digital Adoption & SAP FICO",
      employment: "Freelance / Contract",
      project: "Global Digital Transformation Program",
      period: "Dec 2025 — May 2026",
      location: "Remote, cross-region",
      summary:
        "Used the global standard process as the baseline to support localization, UAT and go-live readiness across Australia, the U.S., Hong Kong and Thailand — working in English throughout.",
      background:
        "A global digital transformation program spanning Australia, the United States, Hong Kong and Thailand, with different local requirements and cross-time-zone collaboration.",
      highlights: [
        "Applied Greenfield / fit-to-standard thinking to identify localization gaps, aligning finance, operations and IT on requirements, design and go-live preparation, and driving meetings, documentation and issue closure in English.",
        "Coordinated 30+ UAT scenarios covering GL posting, internal settlement, WIP, inventory valuation and cost settlement, taking defects from triage and assignment to fix verification and closure.",
        "Supported the restructuring and master-data mapping of 10+ cost and profit centers.",
        "Wrote user manuals for the U.S., Australia, Thailand and Hong Kong, and built a RAG + content-validation workflow to generate, review and maintain training material at scale.",
      ],
      evidence: [
        { value: "4", label: "Regions: AU · US · HK · TH" },
        { value: "30+", label: "UAT scenarios" },
        { value: "10+", label: "Cost / profit centers mapped" },
      ],
      tags: ["SAP FICO", "Global rollout", "Fit-to-standard", "UAT", "Master data", "RAG"],
    },
    {
      id: "lenovo",
      organization: "Lenovo Group Limited",
      role: "Junior Implementation Consultant · Finance Digitalization & SAP FICO",
      employment: "Freelance / Contract",
      project: "North America SAP S/4 Upgrade",
      period: "Jun 2025 — Sep 2025",
      location: "Beijing HQ",
      summary:
        "Led the program's Category C requirements and translated intercompany and cost-allocation rules across North American entities into allocation logic, data definitions and configuration rules.",
      background:
        "Lenovo's North America SAP S/4 upgrade, involving inconsistent intercompany rules across legal entities, internal cost allocation, and finance readiness for a new plant in Saudi Arabia.",
      highlights: [
        "Served as lead for the program's Category C requirements, owning their clarification, follow-up and closure.",
        "Worked with business, tax, finance, IT and ICA teams on 10+ intercompany and cost-allocation scenarios, translating U.S. tax requirements into allocation logic, data definitions and configuration rules for the Inter-company Allocation platform.",
        "Analyzed warranty-cost ownership, profit recognition and internal transactions for the new Saudi plant; consolidated the investment budget in Excel and ran cost estimates, scenario analysis, system tests and risk checks. The findings were adopted in the project solution.",
      ],
      evidence: [
        { value: "Cat. C", label: "Requirements lead" },
        { value: "10+", label: "Intercompany & allocation scenarios" },
      ],
      tags: ["SAP FICO", "Inter-company Allocation", "Financial analysis", "Excel modeling"],
    },
    {
      id: "siemens",
      organization: "Siemens Factory Automation Engineering Co., Ltd.",
      role: "Design & Business Operations Intern",
      project: "“Expert Team” enterprise content program",
      period: "Jun 2024 — Sep 2024",
      location: "Beijing",
      summary:
        "Handled scheduling, cross-team coordination, campaign execution and data reviews for a content program, and standardized how content was produced.",
      background:
        "An enterprise expert-content program with a long production chain and many hand-offs.",
      highlights: [
        "Managed scheduling, coordination, campaigns and data reviews; cumulative platform views passed 800,000 during the internship, up about 40% year over year.",
        "Set up a standard plan–approve–publish–review routine that cut preparation time by about 25%; supported 10+ online events and used data to reallocate content and resources, with engagement up about 20%.",
      ],
      evidence: [
        { value: "800K+", label: "Platform views during internship" },
        { value: "~25%", label: "Shorter prep cycle" },
      ],
      tags: ["Content operations", "Process standardization", "Analytics"],
    },
  ],
};
