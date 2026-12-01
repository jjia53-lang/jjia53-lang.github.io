import type { HeroContent } from "@/types/content";

export const hero: HeroContent = {
  eyebrow: "管理咨询 · 数字化转型 · ERP / SAP · 企业 AI",
  displayName: "贾嘉 Alfred",
  statement: "把分散的业务需求，变成可决策、可追踪的系统方案。",
  summary:
    "威斯康星大学麦迪逊分校经济学本科（辅修数据科学）。参与过联想、技源、佛山照明三个 SAP 项目，做 PMO 治理、FICO 测试与全球推广。",
  availability: "2026 年 12 月毕业 · 2027 年 1 月可入职 · 工作城市不限",
  projectsCta: "查看项目案例",
  resumeCta: "下载简历 PDF",
  emailCta: "联系我",
  proofPoints: [
    {
      id: "sap",
      value: "3",
      label: "SAP 项目",
      note: "联想 · 技源 · 佛山照明",
    },
    {
      id: "uat",
      value: "30+",
      label: "UAT 场景",
      note: "技源全球推广，澳 · 美 · 港 · 泰",
    },
    {
      id: "scope",
      value: "701→23",
      label: "蓝图需求 → 高价值场景",
      note: "佛山照明，团队成果；我负责 PMO 治理",
    },
  ],
  focusMap: {
    title: "我工作的位置",
    layers: [
      {
        id: "business",
        label: "业务",
        items: ["集团财务", "制造成本", "关联交易与分摊", "端到端流程"],
      },
      {
        id: "systems",
        label: "系统",
        items: ["SAP S/4HANA", "FICO", "Group Reporting", "MDG", "MES / WMS / PLM 集成"],
      },
      {
        id: "data",
        label: "数据与 AI",
        items: ["Excel 建模", "SQL", "Python / Pandas", "RAG", "NL2SQL"],
      },
    ],
    deliveryLabel: "交付方式",
    deliveryItems: ["PMO 台账", "ROCI", "UAT", "培训手册", "SOP"],
  },
};
