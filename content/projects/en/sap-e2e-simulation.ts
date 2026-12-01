import type { ProjectCaseStudy } from "@/types/content";

export const sapE2eSimulationCaseStudy: ProjectCaseStudy = {
  slug: "sap-e2e-simulation",
  title: "SAP End-to-End Business Simulation",
  kind: "simulation",
  kindLabel: "Simulation · Group project",
  overview:
    "A group project: using a consumer-goods company as the case, we built a two-entity structure (Beijing and Shanghai) hands-on in an SAP system, ran procurement, production, sales, inventory and financial close as one end-to-end flow, and analyzed how intercompany transactions land in the books.",
  snapshot: {
    problem: "Across two legal entities, stock transfers and semi-finished sales need clear inventory, revenue and cost recognition that finance can trace.",
    role: "End-to-end process design, chart of accounts and costing logic, plus intercompany settlement analysis.",
    result: "Ran procurement through financial close in the training system and analyzed intercompany and month-end close.",
  },
  facts: [
    { label: "Type", value: "Group simulation, hands-on in an SAP system; no real company data" },
    { label: "My role", value: "End-to-end process design, chart of accounts and costing logic, intercompany settlement analysis" },
    { label: "Case company", value: "Fictional consumer-goods company, Beijing / Shanghai entities" },
  ],
  diagram: {
    key: "sap-e2e",
    title: "End-to-end flow across two entities",
    caption:
      "Schematic: the business flow runs from procurement to financial close; stock transfers and semi-finished goods sales between the two entities settle as intercompany transactions and roll into month-end close and profit analysis.",
    labels: {
      chain: "End-to-end flow",
      p1: "Procure",
      p2: "Produce",
      p3: "Inventory",
      p4: "Sell",
      p5: "Financial close",
      entityA: "Beijing entity",
      entityB: "Shanghai entity",
      entitySub: "Legal entity · profit centers",
      ic: "Intercompany",
      icSub: "Stock transfer · semi-finished goods sales",
      close: "Month-end close · revenue recognition · profit analysis",
      note: "Simulation",
    },
  },
  sections: [
    {
      id: "background",
      title: "Background",
      body:
        "The simulated company is a consumer-goods business operating across several legal entities and regions. The case centers on organizational structure, profit centers and intercompany mechanisms, with the goal of making the business flow and the financial flow reconcile.",
    },
    {
      id: "problem",
      title: "Questions to answer",
      items: [
        "When the two entities transfer stock or sell semi-finished goods to each other, where and how are inventory, revenue and cost recognized?",
        "How can each procurement, production and sales step be traced into the chart of accounts and profit analysis?",
      ],
    },
    {
      id: "role",
      title: "My role",
      body: "End-to-end process design, chart-of-accounts and costing logic, and intercompany settlement analysis.",
      note: "Boundary: a group simulation run in an SAP training environment — not implementation experience in a client's production system.",
    },
    {
      id: "actions",
      title: "Key actions",
      items: [
        "Set up the Beijing / Shanghai two-entity structure in SAP, including organization, profit centers and intercompany mechanisms.",
        "Executed the end-to-end flow across procurement, production, sales, inventory and financial close in the system.",
        "Analyzed intercompany stock transfers, semi-finished goods sales, revenue recognition and month-end close.",
        "Designed the chart of accounts, costing logic and profit-analysis framework.",
      ],
    },
    {
      id: "deliverables",
      title: "Deliverables",
      items: [
        "Two-entity legal structure and profit-center design",
        "End-to-end flow from procurement to financial close",
        "Intercompany transaction and settlement analysis framework",
        "Chart of accounts and costing logic",
      ],
    },
    {
      id: "result",
      title: "Result",
      body:
        "The group ran the full procure-to-close flow in SAP and completed the two-entity structure and intercompany settlement analysis. It was done in a simulation environment and does not correspond to any real company go-live.",
    },
    {
      id: "reflection",
      title: "Reflection",
      items: [
        "Intercompany transactions have to be checked from both the logistics side and the finance side — looking at only one makes it easy to miss revenue-recognition or cost-ownership issues.",
      ],
    },
  ],
  tools: ["SAP org structure", "Profit centers", "Intercompany", "Costing", "Month-end close"],
  boundary: "Group simulation, hands-on in an SAP training environment; no real company data or go-live results.",
  confidentiality: "This is a teaching simulation and contains no real client data or internal business information.",
};
