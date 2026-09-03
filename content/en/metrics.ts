import type { MetricsContent } from "@/types/content";

/** Homepage snapshot — narrative highlights, not raw KPI tiles. */
export const metrics: MetricsContent = {
  eyebrow: "At a glance",
  title: "What I bring",
  items: [
    {
      id: "sap",
      label: "SAP transformation",
      value: "S/4HANA upgrade and digital planning for Foshan Lighting",
      hint: "701 blueprint requirements · 23 high-value scenarios · 4 TOGAF domains",
    },
    {
      id: "global",
      label: "Global ERP delivery",
      value: "SAP rollout across six business functions",
      hint: "Sales · production · procurement · quality · warehousing · finance",
    },
    {
      id: "bridge",
      label: "Business–systems bridge",
      value: "Turning complex business problems into accountable action",
      hint: "TOGAF 4A · Clean Core · ROCI · As-Is / To-Be",
    },
    {
      id: "education",
      label: "Education",
      value: "UW–Madison · Economics",
      hint: "Data Science minor · GPA 3.9 / 4.0 · transferred from UC Riverside",
    },
    {
      id: "growth",
      label: "Self-directed growth",
      value: "Project contributor to workstream lead",
      hint: "Indian-subsidiary walkthroughs · user training · UAT",
    },
    {
      id: "analysis",
      label: "Applied analytics",
      value: "Economics and data science in business",
      hint: "Training pricing · asset-data cleansing · finance–business modeling",
    },
  ],
};
