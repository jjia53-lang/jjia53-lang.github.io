import type { ProjectCaseStudy } from "@/types/content";

export const sapS4hanaCaseStudy: ProjectCaseStudy = {
  slug: "sap-s4hana",
  title: "佛山照明 SAP S/4HANA 升级与数智化规划",
  coverImage: "/projects/sap-transformation-cover.png",
  coverAlt: "SAP S/4HANA 数字化转型项目封面示意",
  overview:
    "在佛山照明 SAP S/4HANA 升级与数智化规划项目中担任管理咨询 PMO，以项目治理、企业架构分析与跨团队协同支持方案交付。",
  businessContext: {
    title: "业务背景",
    body:
      "客户正推进 SAP S/4HANA 升级与数智化规划，需要把分散的业务调研问题转化为管理与数字化专题，并协调财务、制造、数据与周边系统团队形成可落地的转型方案。",
  },
  myRole: {
    title: "我的角色",
    body:
      "管理咨询 PMO，支持约 12 人项目团队，连接 7 个客户职能并协调 8 名 SAP 模块及管理咨询顾问，负责项目节奏、问题闭环与管理层沟通材料。",
  },
  keyActivities: {
    title: "关键工作",
    items: [
      "建立 ROCI（Responsible–Owner–Consulted–Informed）协作机制，并维护甘特图、Issue、需求、交付物、依赖、期限与风险的闭环台账。",
      "组织日复盘、周度项目总监汇报和双周管理层沟通，形成状态、风险、待决事项与下一步计划的执行层材料。",
      "用 TOGAF 4A 将 742 条调研问题映射到业务、数据、应用与技术架构，并归并、排序为 20 项管理提升与数字化专题。",
      "围绕 Clean Core，协同 7 个客户职能分析 SAP 与 MES、WMS、PLM 等周边系统的边界与集成关系。",
      "自学 Group Reporting 与 MDG，协助闭环 56 项相关需求；同时探索 Migration Cockpit、MDG DQM / Consolidation、Rule Mining 与受控文本分类等 AI 辅助场景。",
    ],
  },
  quantifiedOutcomes: {
    title: "量化成果",
    items: [
      "742 条调研问题完成架构映射与归并",
      "20 项管理提升与数字化专题形成优先级",
      "7 个客户职能纳入协同机制",
      "56 项 Group Reporting / MDG 相关需求协助闭环",
      "8 名模块与管理咨询顾问协同",
      "约 12 人项目团队获得 PMO 支持",
    ],
  },
  deliverables: {
    title: "交付物",
    items: [
      "ROCI 职责矩阵与项目治理台账",
      "日复盘、周报与双周管理层汇报材料",
      "TOGAF 4A 调研问题映射与专题优先级清单",
      "Clean Core 与周边系统集成分析材料",
      "项目 AI 应用 SOP 与本地知识库方案",
    ],
  },
  capabilitiesDemonstrated: {
    title: "能力体现",
    items: [
      "TOGAF 4A",
      "SAP Clean Core",
      "ROCI / PMO Governance",
      "SAP Group Reporting",
      "SAP MDG",
      "Systems Integration",
      "Executive Communication",
      "Enterprise AI Workflow",
    ],
  },
  confidentialityNotice:
    "本案例仅展示本人参与的工作范围、方法和脱敏成果，不包含客户机密数据、系统配置、内部经营数据或未经授权的项目材料。",
  stats: [
    { label: "调研问题", value: "742" },
    { label: "重点专题", value: "20" },
    { label: "客户职能", value: "7" },
    { label: "GR / MDG 需求", value: "56" },
    { label: "协调顾问", value: "8" },
    { label: "项目团队", value: "~12" },
  ],
  deliverableImages: [
    {
      id: "architecture",
      label: "架构图",
      src: null,
      alt: "脱敏架构图示例",
      placeholderLabel: "脱敏架构图示例即将上线",
    },
    {
      id: "process",
      label: "业务流程图",
      src: null,
      alt: "脱敏流程图示例",
      placeholderLabel: "脱敏流程图示例即将上线",
    },
    {
      id: "pm-board",
      label: "项目管理看板",
      src: null,
      alt: "脱敏项目管理看板示例",
      placeholderLabel: "脱敏项目管理看板示例即将上线",
    },
    {
      id: "exec-deck",
      label: "管理层汇报材料",
      src: null,
      alt: "脱敏管理层汇报材料示例",
      placeholderLabel: "脱敏管理层汇报材料示例即将上线",
    },
  ],
};
