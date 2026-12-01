import type { TableauContent } from "@/types/content";

export const tableau: TableauContent = {
  eyebrow: "可视化",
  title: "Tableau：欧洲 ERP 采用与劳动生产率",
  description:
    "用 Eurostat 公开数据做三个联动看板，比较欧盟 27 国的 ERP 采用率、时间趋势，以及企业规模与行业差异。趋势线只表示相关，不表示因果。",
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
      id: "erp-overview",
      title: "ERP Overview",
      summary: "左图比较各国 ERP 采用与劳动生产率；右侧展开所选国家的规模与行业结构。",
      highlights: [
        "散点图 + 趋势线（相关，非因果）",
        "国家 / 年份参数联动",
        "选中国家高亮，其余灰色",
      ],
      image: "/portfolio/tableau/erp-overview.png",
      imageKind: "tableau-export",
    },
    {
      id: "country-time",
      title: "Country & Time Patterns",
      summary: "左栏看某年各国 ERP 采用排序；右栏跟踪一国 2015–2025 走势，灰线为其他国家对照。",
      highlights: [
        "国家排名条形图",
        "2015–2025 时间序列",
        "点击国家更新走势",
      ],
      image: "/portfolio/tableau/country-time-patterns.png",
      imageKind: "data-preview",
    },
    {
      id: "size-industry",
      title: "Size & Industry Differences",
      summary: "比较各国大–小企业 ERP 采用差距，并查看所选国家的规模分层与行业结构。",
      highlights: [
        "大–小差距（百分点）",
        "规模三档采用率",
        "行业结构条形图",
      ],
      image: "/portfolio/tableau/size-industry-differences.png",
      imageKind: "data-preview",
    },
  ],
};
