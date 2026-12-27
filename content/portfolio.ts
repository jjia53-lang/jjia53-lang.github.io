import type { PortfolioItem } from "@/types/content";

/**
 * Work samples (SAP walkthroughs, Python notebooks, SQL queries, R analyses,
 * Tableau dashboards, Excel models, PowerPoint decks …).
 *
 * How to add one:
 * 1. Put the file under /public/portfolio/ (PDF, image) or use an external URL
 *    (Tableau Public, GitHub, nbviewer …). Remove client data first.
 * 2. Add an entry below with `published: true`.
 * 3. `skillIds` must match ids in content/<locale>/skills.ts
 *    (e.g. "excel", "sql", "python", "sap-fico", "ppt"). Add a new skill item
 *    there first if needed (for example "r" or "tableau").
 *
 * Items with `published: false` are never rendered, so drafts can live here.
 */
export const portfolioItems: PortfolioItem[] = [
  {
    id: "tableau-erp-productivity",
    published: true,
    skillIds: ["tableau"],
    title: {
      cn: "ERP and Productivity 看板",
      en: "ERP and Productivity dashboard",
    },
    summary: {
      cn: "欧盟 27 国 ERP 采用与劳动生产率散点图，以及各年相关系数。",
      en: "EU27 ERP adoption vs labour productivity, with the correlation in each survey year.",
    },
    format: "Tableau · PNG",
    href: "/portfolio/tableau/erp-and-productivity.png",
    image: "/portfolio/tableau/erp-and-productivity.png",
  },
  {
    id: "tableau-country-time",
    published: true,
    skillIds: ["tableau"],
    title: {
      cn: "Country & Time Patterns 看板",
      en: "Country & Time Patterns dashboard",
    },
    summary: {
      cn: "各国与欧盟中位数的差距，并跟踪单国 2015–2025 走势。",
      en: "Distance from the EU27 median plus 2015–2025 trend for a selected EU member.",
    },
    format: "Tableau · PNG",
    href: "/portfolio/tableau/country-time-patterns.png",
    image: "/portfolio/tableau/country-time-patterns.png",
  },
  {
    id: "tableau-size-industry",
    published: true,
    skillIds: ["tableau"],
    title: {
      cn: "Size & Industry Differences 看板",
      en: "Size & Industry Differences dashboard",
    },
    summary: {
      cn: "各国大、中、小企业的 ERP 采用率，以及行业 × 国家热力表。",
      en: "ERP adoption by firm size in each country, with an industry × country heatmap.",
    },
    format: "Tableau · PNG",
    href: "/portfolio/tableau/size-industry-differences.png",
    image: "/portfolio/tableau/size-industry-differences.png",
  },
];

export function getPublishedPortfolio(): PortfolioItem[] {
  return portfolioItems.filter((item) => item.published);
}

export function getPortfolioForSkill(skillId: string): PortfolioItem[] {
  return getPublishedPortfolio().filter((item) => item.skillIds.includes(skillId));
}
