import type { ProjectCaseStudy } from "@/types/content";

export const sapE2eSimulationCaseStudy: ProjectCaseStudy = {
  slug: "sap-e2e-simulation",
  title: "SAP End-to-End Business Simulation",
  coverImage: "/projects/sap-e2e-cover.png",
  coverAlt: "Cover visual for SAP end-to-end business process simulation",
  overview:
    "FMCG case study designing a dual-entity operating model in Beijing and Shanghai with end-to-end procurement, production, sales, inventory, and finance flows.",
  businessContext: {
    title: "Business Context",
    body:
      "Simulated a fast-moving consumer goods enterprise with multi-entity operations, profit centers, intercompany transactions, and cross-regional coordination.",
  },
  myRole: {
    title: "My Role",
    body:
      "Designed end-to-end process flows, finance account structures, costing logic, and intercompany settlement analysis.",
  },
  keyActivities: {
    title: "Key Activities",
    items: [
      "Designed dual-entity operating architecture in Beijing and Shanghai, including org structure, profit centers, and intercompany mechanisms.",
      "Built end-to-end flows across procurement, production, sales, inventory, and financial settlement.",
      "Analyzed cross-company transfers, semi-finished goods sales, revenue recognition, and monthly closing.",
      "Designed chart of accounts, costing logic, and profit analysis framework.",
    ],
  },
  quantifiedOutcomes: {
    title: "Outcomes",
    items: [
      "Dual-entity architecture and profit center design",
      "End-to-end process coverage from procurement to finance",
      "Intercompany transaction and settlement analysis framework",
    ],
  },
  capabilitiesDemonstrated: {
    title: "Capabilities Demonstrated",
    items: [
      "SAP",
      "Business Process Design",
      "Finance & Controlling",
      "Intercompany Transactions",
    ],
  },
  confidentialityNotice:
    "This is an academic simulation project and does not include real client or financial data.",
  deliverableImages: [],
};
