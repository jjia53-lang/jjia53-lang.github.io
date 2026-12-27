import type { TableauContent } from "@/types/content";

export const tableau: TableauContent = {
  eyebrow: "Visualization",
  title: "Tableau: ERP adoption and labour productivity in Europe",
  description:
    "Three linked dashboards and a five-point story on Eurostat public data: how ERP adoption varies across EU countries, firm sizes and industries, and how it relates to labour productivity. Association, not causation.",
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
      id: "country-time",
      title: "Country & Time Patterns",
      summary:
        "In 2025, ERP adoption ranged from 22% of enterprises (Croatia) to 66% (Denmark); the EU27 median was 41.3%, up 5.7 pp since 2015.",
      highlights: [
        "Distance from the EU27 median, by country",
        "2015–2025 path of a selected country",
        "Click a bar or a line to select a country",
      ],
      image: "/portfolio/tableau/country-time-patterns.png",
      imageKind: "tableau-export",
    },
    {
      id: "size-industry-differences",
      title: "Size & Industry Differences",
      summary:
        "Large firms adopt ERP at more than twice the rate of small firms: 88% vs 37% (EU medians, 2025).",
      highlights: [
        "Small / medium / large firms, sorted by the large–small gap",
        "Industry × country heatmap",
        "Info & comms 58% vs Hotels & food 23%",
      ],
      image: "/portfolio/tableau/size-industry-differences.png",
      imageKind: "tableau-export",
    },
    {
      id: "erp-and-productivity",
      title: "ERP and Productivity",
      summary:
        "Across all 27 countries the 2025 link is weak (r = 0.24); without Ireland and Luxembourg r = 0.57. Association, not causation.",
      highlights: [
        "Scatterplot by year, two outliers labeled",
        "Pearson r in each of the six survey years",
        "Without the outliers, r stays at 0.57–0.72",
      ],
      image: "/portfolio/tableau/erp-and-productivity.png",
      imageKind: "tableau-export",
    },
  ],
};
