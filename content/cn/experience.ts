import type { ExperienceContent } from "@/types/content";

export const experience: ExperienceContent = {
  eyebrow: "经历",
  title: "项目与实习经历",
  description: "时间线摘要。有案例的条目点进公司名可读案例；完整贡献见「查看完整经历」。",
  pageTitle: "经历",
  pageDescription:
    "麦禾创的欧洲客户项目、三个 SAP 项目（Freelance / Contract）与一段西门子实习：背景、本人职责、关键工作与范围数字。",
  viewAllLabel: "查看完整经历",
  viewAllHref: "/cn/experience/",
  caseLinkLabel: "阅读项目案例",
  backgroundLabel: "项目背景",
  contributionsLabel: "我做了什么",
  items: [
    {
      id: "mhc",
      organization: "麦禾创信息科技（上海）有限公司",
      role: "初级顾问（Freelance）",
      project: "客户项目：欧洲客户",
      period: "2026.10 — 至今",
      summary:
        "客户项目：欧洲客户。",
      highlights: [
        "P2P 现状梳理：梳理采购到付款（P2P）流程现状，归纳流程痛点。",
        "主数据抽样方案：制定物料、供应商与采购价格主数据的抽样方案，用于建立数据质量基线。",
        "权限治理与职责分离（SoD）：参与梳理权限治理与职责分离现状，汇总问题。",
        "GDPR 数据合规：起草项目数据处理方案，支持欧洲至中国数据传输的 GDPR 合规准备。",
        "售前 OTC 调研：在售前阶段准备订单到收款（OTC）调研，形成问题清单与调研框架。",
      ],
    },
    {
      id: "eviden",
      organization: "源讯中国（艾维登 Eviden）",
      role: "初级咨询顾问 · PMO 助理",
      employment: "Freelance / Contract",
      project: "佛山照明 SAP S/4HANA 升级与数智化规划",
      period: "2026.06 — 2026.09",
      location: "佛山",
      summary:
        "在约 12 人咨询团队、7 大客户职能并行的蓝图阶段，承担 PMO 节奏与信息治理，直接协调 8 名顾问。",
      background:
        "佛山照明推进 SAP S/4HANA 升级与数智化规划。项目处于蓝图规划阶段，需求来自多个业务与技术团队，版本持续变化。",
      highlights: [
        "以 ROCI（Responsible–Owner–Consulted–Informed）矩阵明确决策权与责任边界，维护甘特图及 Issue、需求、交付物台账，覆盖依赖、期限与风险。",
        "组织每日复盘，支持周度项目总监汇报与双周客户管理层沟通，把进度、风险、待决事项与下一步提炼为管理层材料。",
        "借鉴 TOGAF 4A，参与把蓝图需求按业务、数据、应用、技术四域归类，支持去重、评审与溯源；团队最终沉淀 742 条访谈发现 → 20 项举措。",
        "以 Clean Core 为约束，支持梳理核心业务流程及 MES / WMS / PLM 集成需求。",
        "研究 Migration Cockpit、MDG DQM / Consolidation、Rule Mining 与受控文本分类，形成项目 AI 使用 SOP，并搭建本地知识库校验术语、语义及人员识别。",
      ],
      evidence: [
        { value: "8", label: "直接协调的顾问" },
        { value: "7", label: "并行协作的客户职能" },
        { value: "742→20", label: "访谈发现 → 举措（团队成果）" },
      ],
      tags: ["PMO", "ROCI", "TOGAF 4A", "Clean Core", "SAP S/4HANA", "MDG"],
      caseHref: "/cn/projects/sap-s4hana/",
    },
    {
      id: "tsi",
      organization: "技源集团",
      role: "初级实施顾问 · 数字化推广与 SAP FICO",
      employment: "Freelance / Contract",
      project: "全球数字化转型项目",
      period: "2025.12 — 2026.05",
      location: "跨区域远程",
      summary:
        "以全球标准流程为基线，支持澳大利亚、美国、香港、泰国四地的本地化对齐、UAT 与上线准备，全程以英语推进。",
      background:
        "覆盖澳大利亚、美国、香港与泰国的全球数字化转型项目，各地需求不同且跨时区协作。",
      highlights: [
        "借鉴 Greenfield / fit-to-standard 思路识别本地化差异，协同财务、运营和 IT 完成需求确认、方案对齐及上线准备，并以英语推进会议、文档和问题闭环。",
        "统筹 30 余项 UAT 场景，覆盖总账过账、内部结算、在制品核算、库存估值与成本结算，推动问题定位、分派、修复验证和关闭。",
        "参与 10 余个成本 / 利润中心的架构调整与主数据映射。",
        "编写美国、澳大利亚、泰国和香港四地操作手册，并搭建结合知识库 RAG 与内容校验的 AI 工作流，用于培训材料批量生成、复核与维护。",
      ],
      evidence: [
        { value: "4", label: "地区：澳 · 美 · 港 · 泰" },
        { value: "30+", label: "UAT 场景" },
        { value: "10+", label: "成本 / 利润中心映射" },
      ],
      tags: ["SAP FICO", "Global Rollout", "Fit-to-standard", "UAT", "主数据", "RAG"],
    },
    {
      id: "lenovo",
      organization: "联想集团",
      role: "初级实施顾问 · 财务数字化与 SAP FICO",
      employment: "Freelance / Contract",
      project: "北美 SAP S/4 升级项目",
      period: "2025.06 — 2025.09",
      location: "北京总部",
      summary:
        "牵头项目中的 C 类需求；把北美多法人的关联交易与成本分摊规则，转化为分摊逻辑、数据口径和配置规则。",
      background:
        "联想北美 SAP S/4 升级，涉及多法人实体间规则不一的关联交易、内部成本分摊，以及沙特新工厂的财务上线准备。",
      highlights: [
        "担任项目 C 类需求的 lead，负责该类需求的梳理、跟进与闭环。",
        "协同业务、税务、财务、IT 及 ICA 团队梳理 10 余项关联交易与内部成本分摊场景，结合美国当地税务要求，把需求转化为分摊逻辑、数据口径与配置规则，支持 Inter-company Allocation 平台规则对齐。",
        "围绕沙特新工厂的保修成本归属、利润确认与内部交易开展分析；用 Excel 汇总投资预算，完成成本测算、情景分析、系统测试和风险检查，相关结论被纳入项目方案。",
      ],
      evidence: [
        { value: "C 类", label: "需求 lead" },
        { value: "10+", label: "关联交易与分摊场景" },
      ],
      tags: ["SAP FICO", "Inter-company Allocation", "财务分析", "Excel 建模"],
    },
    {
      id: "siemens",
      organization: "西门子工厂自动化工程有限公司",
      role: "设计与业务运营实习生",
      project: "“专家天团”企业内容项目",
      period: "2024.06 — 2024.09",
      location: "北京",
      summary:
        "负责内容项目的排期、跨团队协调、活动执行与数据复盘，并把制作流程标准化。",
      background:
        "“专家天团”企业内容项目，内容制作链路长、协作节点多。",
      highlights: [
        "负责排期、跨团队协调、活动执行与数据复盘；任职期间平台累计点击量突破 80 万，同比提升约 40%。",
        "建立策划、审批、发布与复盘的标准化机制，内容准备周期缩短约 25%；支持 10 余场线上活动，并以数据优化内容与资源配置，用户参与率提升约 20%。",
      ],
      evidence: [
        { value: "80万+", label: "任职期间平台累计点击" },
        { value: "约 25%", label: "内容准备周期缩短" },
      ],
      tags: ["内容运营", "流程标准化", "数据复盘"],
    },
  ],
};
