import type { TableauContent } from "@/types/content";

export const tableau: TableauContent = {
  eyebrow: "可视化",
  title: "Tableau：欧洲 ERP 采用与劳动生产率",
  description:
    "用 Eurostat 公开数据做三个联动看板和一个五页故事，看欧盟 27 国的 ERP 采用率如何随国家、企业规模和行业变化，以及它与劳动生产率的关系。只表示相关，不表示因果。",
  courseLabel: "欧盟 27 国 · 2015–2025",
  toolsLabel: "Tableau Desktop · Eurostat",
  downloadLabel: "下载 Tableau 工作簿 (.twbx)",
  downloadHref: "/portfolio/tableau/final_project_dashboard.twbx",
  imageKindLabels: {
    "tableau-export": "Tableau 导出截图",
    "data-preview": "同数据静态预览",
  },
  openImageLabel: "查看大图",
  dashboards: [
    {
      id: "country-time",
      title: "Country & Time Patterns",
      summary:
        "2025 年各国企业 ERP 采用率从 22%（克罗地亚）到 66%（丹麦）；欧盟 27 国中位数 41.3%，比 2015 年高 5.7 个百分点。",
      highlights: [
        "各国与欧盟 27 国中位数的差距",
        "所选国家 2015–2025 走势",
        "点击条形或折线切换国家",
      ],
      image: "/portfolio/tableau/country-time-patterns.png",
      imageKind: "tableau-export",
    },
    {
      id: "size-industry-differences",
      title: "Size & Industry Differences",
      summary:
        "大企业的 ERP 采用率是小企业的两倍多：88% 对 37%（2025 年欧盟中位数）。",
      highlights: [
        "小 / 中 / 大企业对比，按大–小差距排序",
        "行业 × 国家热力表",
        "信息通信 58%，住宿餐饮 23%",
      ],
      image: "/portfolio/tableau/size-industry-differences.png",
      imageKind: "tableau-export",
    },
    {
      id: "erp-and-productivity",
      title: "ERP and Productivity",
      summary:
        "2025 年 27 国整体相关较弱（r = 0.24）；剔除爱尔兰和卢森堡后 r = 0.57。只表示相关，不表示因果。",
      highlights: [
        "分年份散点图，标注两个离群国家",
        "六个调查年份的 Pearson r",
        "剔除离群国家后，r 保持在 0.57–0.72",
      ],
      image: "/portfolio/tableau/erp-and-productivity.png",
      imageKind: "tableau-export",
    },
  ],
};
