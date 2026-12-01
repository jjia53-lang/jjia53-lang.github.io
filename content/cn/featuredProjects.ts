import type { FeaturedProjectsContent } from "@/types/content";

export const featuredProjects: FeaturedProjectsContent = {
  eyebrow: "项目案例",
  title: "项目案例",
  description:
    "一个客户项目、一个个人原型、一个小组仿真。每个案例都写明哪些是我做的，哪些是团队成果。",
  viewAllLabel: "全部案例",
  viewAllHref: "/cn/projects/",
  viewCaseStudyLabel: "阅读案例",
  roleLabel: "我的角色：",
  items: [
    {
      slug: "sap-s4hana",
      title: "佛山照明 SAP S/4HANA 升级与数智化规划",
      kind: "client",
      kindLabel: "客户项目 · 团队成果",
      status: "进行中",
      period: "2026.06 — 至今",
      role: "PMO 助理：治理节奏、台账与评审输入",
      summary:
        "多团队需求持续变化。我用一套统一台账和 TOGAF 四域归类，支持团队把 701 条需求收敛为 23 项高价值场景。",
      tags: ["PMO", "ROCI", "TOGAF 4A", "Clean Core"],
      diagram: "fsl-governance",
    },
    {
      slug: "jimu-claw",
      title: "JIMU Claw / 积木 Claw",
      kind: "prototype",
      kindLabel: "个人项目 · 原型开发中",
      status: "开发中",
      period: "2026.05 — 至今",
      role: "独立发起与原型设计",
      summary:
        "面向 ERP 知识的 AI 原型：知识问题走 RAG，数据问题走 NL2SQL，再用三个控制点约束回答质量。",
      tags: ["RAG", "NL2SQL", "Dify", "DB-GPT"],
      diagram: "jimu-architecture",
    },
    {
      slug: "sap-e2e-simulation",
      title: "SAP 端到端业务仿真",
      kind: "simulation",
      kindLabel: "仿真实践 · 小组项目",
      role: "流程设计与财务逻辑梳理",
      summary:
        "小组项目：在 SAP 系统中搭建北京、上海双公司架构，跑通从采购到财务结算的全流程。",
      tags: ["SAP", "流程设计", "公司间交易", "成本核算"],
      diagram: "sap-e2e",
    },
  ],
};
