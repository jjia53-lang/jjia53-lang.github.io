import type { CapabilitiesContent } from "@/types/content";

export const capabilities: CapabilitiesContent = {
  eyebrow: "Capabilities",
  title: "Capability areas",
  description: "Capability areas distilled from the methods, SAP delivery, analytics, and AI work in my latest resume.",
  items: [
    {
      id: "dx",
      title: "Management Consulting & Problem Structuring",
      description:
        "Combines industrial economics, analytics, and TOGAF to turn fragmented business inputs into priorities, management themes, and actions.",
    },
    {
      id: "erp",
      title: "ERP / SAP Consulting",
      description:
        "Applies FICO, MM, Group Reporting, and MDG knowledge across six business functions, manufacturing cost, and end-to-end processes.",
    },
    {
      id: "tech",
      title: "Project Governance & Transformation Delivery",
      description:
        "Uses PMO governance, ROCI, UAT, and executive materials to drive accountable delivery, including walkthroughs, training, and workstream coordination.",
    },
    {
      id: "data-ai",
      title: "Data & AI Products",
      description:
        "Uses Excel, SQL, Python / Pandas, and RAG / NL2SQL workflows for analysis, knowledge governance, and prototyping.",
    },
  ],
};
