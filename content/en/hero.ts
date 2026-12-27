import type { HeroContent } from "@/types/content";

export const hero: HeroContent = {
  eyebrow: "Management consulting · Digital transformation · ERP / SAP · Enterprise AI",
  displayName: "Alfred Jia",
  statement: "I turn scattered business requirements into system plans people can decide on and track.",
  summary:
    "Economics B.S. at UW–Madison with a Data Science minor. I've worked on three SAP programs — Lenovo, TSI and Foshan Lighting — across PMO governance, FICO testing and a global rollout. I'm now on a project for a European client at MHC.",
  availability: "Graduating Dec 2026 · Open to relocation",
  projectsCta: "View case studies",
  resumeCta: "Download resume (PDF)",
  emailCta: "Contact me",
  proofPoints: [
    {
      id: "sap",
      value: "3",
      label: "SAP programs",
      note: "Lenovo · TSI · Foshan Lighting",
    },
    {
      id: "uat",
      value: "30+",
      label: "UAT scenarios",
      note: "TSI global rollout: AU · US · HK · TH",
    },
    {
      id: "scope",
      value: "742→20",
      label: "Interview findings → initiatives",
      note: "Foshan Lighting, team output; I ran PMO governance",
    },
  ],
  focusMap: {
    title: "Where I work",
    layers: [
      {
        id: "business",
        label: "Business",
        items: ["Group finance", "Manufacturing cost", "Intercompany & allocation", "End-to-end processes"],
      },
      {
        id: "systems",
        label: "Systems",
        items: ["SAP S/4HANA", "FICO", "Group Reporting", "MDG", "MES / WMS / PLM integration"],
      },
      {
        id: "data",
        label: "Data & AI",
        items: ["Excel modeling", "SQL", "Python / Pandas", "RAG", "NL2SQL"],
      },
    ],
    deliveryLabel: "How I deliver",
    deliveryItems: ["PMO trackers", "ROCI", "UAT", "User manuals", "SOPs"],
  },
};
