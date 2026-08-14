import type { MetricsContent } from "@/types/content";

/** Homepage snapshot — narrative highlights, not raw KPI tiles. */
export const metrics: MetricsContent = {
  eyebrow: "快速了解",
  title: "我能带来什么",
  items: [
    {
      id: "sap",
      label: "SAP 转型交付",
      value: "佛山照明 S/4HANA 升级与数智化规划",
      hint: "742 条调研问题 · 20 项专题 · 56 项 GR / MDG 需求",
    },
    {
      id: "global",
      label: "全球 ERP 经验",
      value: "六大业务职能 SAP Rollout",
      hint: "销售 · 生产 · 采购 · 质检 · 仓储 · 财务",
    },
    {
      id: "bridge",
      label: "业务与系统桥梁",
      value: "把复杂业务问题转成行动闭环",
      hint: "TOGAF 4A · Clean Core · ROCI · As-Is / To-Be",
    },
    {
      id: "education",
      label: "学术背景",
      value: "UW–Madison · Economics",
      hint: "Data Science 辅修 · GPA 3.9 / 4.0 · UCR 转学经历",
    },
    {
      id: "growth",
      label: "自驱成长",
      value: "从项目贡献者到模块负责人",
      hint: "支持印度子公司流程讲解 · 用户培训 · UAT",
    },
    {
      id: "analysis",
      label: "分析实践",
      value: "经济学与数据科学的业务应用",
      hint: "职业培训定价 · 资产数据清理 · 业财融合建模",
    },
  ],
};
