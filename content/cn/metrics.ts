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
      value: "跨区域 SAP Rollout 交付",
      hint: "覆盖澳大利亚、美国、香港与泰国",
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
      id: "availability",
      label: "入职时间",
      value: "2027 年 1 月起全职",
      hint: "工作城市不限",
    },
    {
      id: "focus",
      label: "优先方向",
      value: "管理咨询 · 数字化转型 · ERP / SAP",
      hint: "兼具技术咨询与数据 / AI 产品实践",
    },
  ],
};
