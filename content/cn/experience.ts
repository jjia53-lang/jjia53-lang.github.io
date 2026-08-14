import type { ExperienceContent } from "@/types/content";

export const experience: ExperienceContent = {
  eyebrow: "经历",
  title: "工作经历",
  description: "聚焦项目背景、角色职责、关键工作与可量化成果。",
  viewAllLabel: "查看全部经历",
  viewAllHref: "/cn/experience/",
  expandLabel: "展开详情",
  collapseLabel: "收起详情",
  homepagePreviewCount: 3,
  items: [
    {
      id: "eviden",
      organization: "源讯中国（艾维登 Eviden）",
      clientName: "佛山照明",
      role: "咨询顾问（Freelance / Contract）· 管理咨询 PMO",
      project: "佛山照明 SAP S/4HANA 升级与数智化规划",
      period: "2026.06 — 至今",
      location: "佛山",
      background:
        "以独立顾问身份参与佛山照明 SAP S/4HANA 升级与数智化规划，在约 12 人咨询团队与 7 大客户职能并行协作的环境中支持项目治理、架构议题与方案分析。",
      roleSummary:
        "承担 PMO 节奏与信息治理，直接协调 8 名顾问，并把进度、风险、待决策事项和下一步计划提炼为管理层材料与责任闭环。",
      highlights: [
        "使用 ROCI（Responsible–Owner–Consulted–Informed）矩阵明确决策权与责任边界，并维护甘特图、Issue、需求和交付物台账，形成覆盖依赖、期限与风险的闭环。",
        "组织每日复盘并支持周度项目总监、双周客户管理层沟通，将进度、风险、待决策事项与下一步计划提炼为管理层材料。",
        "借鉴 TOGAF 4A，将 742 条调研问题映射至业务、数据、应用与技术架构，按重要性和紧迫性排序并提炼 20 项管理提升与数字化专题。",
        "以 Clean Core 为约束，梳理 7 大职能流程及 MES / WMS / PLM 集成需求；自学 Group Reporting 与 MDG，并推动解决 56 项相关需求。",
        "研究 Migration Cockpit、MDG DQM / Consolidation、Rule Mining 与受控文本分类，形成项目 AI 使用 SOP，并搭建本地知识库校验术语、语义及人员识别。",
      ],
      tags: ["PMO", "TOGAF 4A", "SAP S/4HANA", "Clean Core", "Group Reporting", "MDG"],
    },
    {
      id: "tci",
      organization: "技源集团",
      role: "实施顾问（Freelance / Contract）· 数字化推广与 SAP FICO",
      project: "全球数字化转型项目",
      period: "2025.12 — 2026.05",
      location: "跨区域远程",
      background:
        "参与覆盖澳大利亚、美国、香港与泰国的全球数字化转型项目，在需求差异与跨时区环境下支持标准流程推广、本地化对齐与上线准备。",
      roleSummary:
        "以全球标准流程为基线识别本地差异，协同财务、运营与 IT 团队，以英语推进会议、文档、测试、主数据与问题闭环。",
      highlights: [
        "借鉴 Greenfield / fit-to-standard 思路，以全球标准流程为基线识别本地化差异，完成需求确认、方案对齐及上线准备。",
        "统筹 30 余项 UAT 场景，覆盖总账过账、内部结算、在制品核算、库存估值与成本结算，并参与 10 余个成本 / 利润中心架构调整和主数据映射。",
        "完成美国、澳大利亚、泰国和香港操作手册编写，并搭建结合知识库 RAG 与内容校验的 AI 工作流，用于培训材料批量生成、复核与维护。",
      ],
      tags: ["SAP FICO", "Global Rollout", "Fit-to-standard", "UAT", "RAG"],
    },
    {
      id: "lenovo",
      organization: "联想集团",
      role: "实施顾问（Freelance / Contract）· 财务数字化与 SAP FICO",
      project: "北美 SAP S/4 升级项目",
      period: "2025.06 — 2025.09",
      location: "北京总部",
      background:
        "参与联想北美 SAP S/4 升级项目，围绕多法人关联交易、内部成本分摊与新工厂财务上线支持跨职能方案分析。",
      roleSummary:
        "协同业务、税务、财务、IT 与 ICA 团队，将业务与税务要求转化为分摊逻辑、数据口径、配置规则和风险检查。",
      highlights: [
        "梳理 10 余项关联交易与内部成本分摊场景，结合美国当地税务要求支持 Inter-company Allocation 平台规则对齐。",
        "围绕沙特新工厂的保修成本归属、利润确认与内部交易开展分析，使用 Excel 汇总投资预算并完成成本测算、情景分析、系统测试和风险检查。",
      ],
      tags: ["SAP FICO", "Inter-company Allocation", "财务分析", "Excel"],
    },
    {
      id: "siemens",
      organization: "西门子工厂自动化工程有限公司",
      role: "设计与业务运营实习生",
      project: "“专家天团”企业内容项目",
      period: "2024.06 — 2024.09",
      location: "北京",
      background:
        "参与“专家天团”企业内容项目，支持排期、跨团队协调、活动执行、数据复盘与内容制作流程优化。",
      roleSummary:
        "通过标准化策划、审批、发布与复盘机制提升内容触达和运营效率。",
      highlights: [
        "任职期间平台累计点击量突破 80 万，同比增长约 40%。",
        "将内容准备周期缩短约 25%；支持 10 余场线上活动，并推动用户参与率提升约 20%。",
      ],
      tags: ["内容运营", "数据分析", "活动管理"],
    },
  ],
};
