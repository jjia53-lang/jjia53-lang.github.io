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
        "Turns fragmented issues into priorities and recommendations through structured analysis and executive communication.",
    },
    {
      id: "erp",
      title: "ERP / SAP Consulting",
      description:
        "Applies a FICO foundation with exposure to Group Reporting, MDG, manufacturing cost, and end-to-end process work.",
    },
    {
      id: "tech",
      title: "Project Governance & Transformation Delivery",
      description:
        "Uses PMO governance, ROCI, risk and deliverable tracking, UAT, and executive materials to drive accountable delivery.",
    },
    {
      id: "data-ai",
      title: "Data & AI Products",
      description:
        "Uses SQL, Python / Pandas, and enterprise AI workflows for analysis, knowledge governance, and prototyping.",
    },
  ],
};
