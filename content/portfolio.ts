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
    id: "tableau-erp-overview",
    published: true,
    skillIds: ["tableau"],
    title: {
      cn: "ERP Overview 看板",
      en: "ERP Overview dashboard",
    },
    summary: {
      cn: "欧盟 27 国 ERP 采用与劳动生产率散点图，联动规模与行业明细。",
      en: "EU27 ERP adoption vs labour productivity, with size and industry drill-downs.",
    },
    format: "Tableau · PNG",
    href: "/portfolio/tableau/erp-overview.png",
    image: "/portfolio/tableau/erp-overview.png",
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
      cn: "各国 ERP 采用排序，并跟踪单国 2015–2025 走势。",
      en: "Country ranking plus 2015–2025 trend for a selected EU member.",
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
      cn: "大–小企业 ERP 采用差距，以及所选国家的规模与行业结构。",
      en: "Large–small ERP gap with size-band and industry structure for the selection.",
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
