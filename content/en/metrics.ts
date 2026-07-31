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
      hint: "742 research issues · 20 topics · 56 GR / MDG requirements",
    },
    {
      id: "global",
      label: "Global ERP delivery",
      value: "Cross-regional SAP rollout support",
      hint: "Australia · United States · Hong Kong · Thailand",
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
      id: "availability",
      label: "Availability",
      value: "Full-time from January 2027",
      hint: "Open across locations",
    },
    {
      id: "focus",
      label: "Priority focus",
      value: "Management consulting · digital transformation · ERP / SAP",
      hint: "Also experienced in technology consulting and data / AI products",
    },
  ],
};
