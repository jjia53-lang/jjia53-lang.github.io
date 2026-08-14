import type { FeaturedProjectsContent } from "@/types/content";

export const featuredProjects: FeaturedProjectsContent = {
  eyebrow: "Projects",
  title: "Featured projects",
  description: "Selected consulting and product work. Full case studies on dedicated pages.",
  viewAllLabel: "View all projects",
  viewAllHref: "/en/projects/",
  viewCaseStudyLabel: "View case study",
  items: [
    {
      id: "sap-s4hana",
      slug: "sap-s4hana",
      title: "Foshan Lighting SAP S/4HANA Upgrade & Digital Planning",
      description:
        "Structured 742 research issues through TOGAF 4A into 20 management and digital themes, with PMO governance across the engagement.",
      meta: "Case study",
      tags: [
        "TOGAF 4A",
        "Clean Core",
        "PMO",
        "SAP S/4HANA",
      ],
      href: "/en/projects/sap-s4hana/",
      coverImage: "/projects/sap-transformation-cover.png",
      coverAlt: "Cover visual for SAP S/4HANA digital transformation case",
      coverTreatment: "image",
    },
    {
      id: "jimu-claw",
      slug: "jimu-claw",
      title: "JIMU Claw",
      description:
        "A knowledge-governance, process Q&A, and NL2SQL prototype for ERP training and consulting, with RAG and output validation (in development).",
      meta: "Product",
      status: "In Development",
      tags: ["RAG", "NL2SQL", "Knowledge Governance"],
      href: "/en/projects/jimu-claw/",
      coverImage: "/projects/jimu-claw-cover.png",
      coverAlt: "Cover visual for JIMU Claw enterprise AI knowledge product",
      coverTreatment: "image",
    },
    {
      id: "sap-e2e-simulation",
      slug: "sap-e2e-simulation",
      title: "SAP End-to-End Business Simulation",
      description:
        "FMCG case study covering dual-entity architecture and end-to-end procurement, production, sales, inventory, and finance flows.",
      meta: "Simulation",
      tags: ["SAP", "Process Design", "Finance"],
      href: "/en/projects/sap-e2e-simulation/",
      coverImage: "/projects/sap-e2e-cover.png",
      coverTreatment: "image",
      coverAlt: "Cover visual for SAP end-to-end business process simulation",
    },
  ],
};
