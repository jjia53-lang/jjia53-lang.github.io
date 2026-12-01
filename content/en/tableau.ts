import type { TableauContent } from "@/types/content";

export const tableau: TableauContent = {
  eyebrow: "Visualization",
  title: "Tableau: ERP adoption and labour productivity in Europe",
  description:
    "Three linked dashboards on Eurostat public data — ERP adoption across the EU27, time trends, and size / industry gaps. Trendlines show association, not causation.",
  courseLabel: "EU27 · 2015–2025",
  toolsLabel: "Tableau Desktop · Eurostat",
  downloadLabel: "Download Tableau workbook (.twbx)",
  downloadHref: "/portfolio/tableau/final_project_dashboard.twbx",
  imageKindLabels: {
    "tableau-export": "Tableau export",
    "data-preview": "Static preview from project data",
  },
  openImageLabel: "Open full image",
  dashboards: [
    {
      id: "erp-overview",
      title: "ERP Overview",
      summary:
        "Compare countries on ERP adoption vs labour productivity, then drill into size and industry for the selected country.",
      highlights: [
        "Scatter + trendline (association ≠ causation)",
        "Country / year parameters",
        "Selected country in blue; others grey",
      ],
      image: "/portfolio/tableau/erp-overview.png",
      imageKind: "tableau-export",
    },
    {
      id: "country-time",
      title: "Country & Time Patterns",
      summary:
        "Rank countries on ERP adoption for a given year, then follow one country from 2015–2025 against the EU27 backdrop.",
      highlights: [
        "Country ranking bars",
        "2015–2025 time series",
        "Click a country to update the trend",
      ],
      image: "/portfolio/tableau/country-time-patterns.png",
      imageKind: "data-preview",
    },
    {
      id: "size-industry",
      title: "Size & Industry Differences",
      summary:
        "Compare the large–small ERP gap across countries, then explore size bands and industry structure for the selection.",
      highlights: [
        "Large − small gap (pp)",
        "Three size bands",
        "Industry adoption bars",
      ],
      image: "/portfolio/tableau/size-industry-differences.png",
      imageKind: "data-preview",
    },
  ],
};
