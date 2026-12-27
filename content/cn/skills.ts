import type { SkillsContent } from "@/types/content";

export const skills: SkillsContent = {
  eyebrow: "能力",
  title: "能力与用法",
  description:
    "只列实际用过的方法和工具。色条与标签表示使用程度；点开任意一项，可看到它用在了哪个项目。",
  levelLegend: "使用程度",
  levelLabels: {
    practice: "客户项目中使用",
    prototype: "原型 / 仿真中使用",
    working: "工具熟悉",
  },
  samplesLabel: "作品样例",
  groups: [
    {
      id: "consulting",
      title: "咨询方法与项目治理",
      items: [
        {
          id: "pmo",
          name: "PMO 治理 · ROCI",
          level: "practice",
          evidence: "佛山照明：职责矩阵、甘特图与 Issue / 需求 / 交付物台账，日复盘与管理层汇报节奏。",
          links: [{ label: "佛山照明案例", href: "/cn/projects/sap-s4hana/" }],
        },
        {
          id: "togaf",
          name: "TOGAF 4A · Clean Core",
          level: "practice",
          evidence: "佛山照明：按业务、数据、应用、技术四域归类需求；以 Clean Core 约束梳理 MES / WMS / PLM 集成边界。",
          links: [{ label: "佛山照明案例", href: "/cn/projects/sap-s4hana/" }],
        },
        {
          id: "fit-to-standard",
          name: "Fit-to-standard · As-Is / To-Be",
          level: "practice",
          evidence: "技源：以全球标准流程为基线识别四地本地化差异，支持需求确认与上线准备。",
        },
        {
          id: "uat",
          name: "UAT 规划与问题闭环",
          level: "practice",
          evidence: "技源：30 余项财务 UAT 场景，覆盖总账、内部结算、在制品、库存估值与成本结算。",
        },
      ],
    },
    {
      id: "sap",
      title: "SAP 与业务系统",
      items: [
        {
          id: "sap-fico",
          name: "SAP FICO",
          level: "practice",
          evidence: "联想：关联交易与成本分摊规则；技源：财务 UAT 与 10 余个成本 / 利润中心映射。",
        },
        {
          id: "sap-gr-mdg",
          name: "Group Reporting · MDG",
          level: "practice",
          evidence: "自学后用于佛山照明的集团财务与主数据相关需求分析；研究 MDG DQM / Consolidation 在迁移中的应用。",
        },
        {
          id: "sap-e2e",
          name: "端到端流程（采购 → 财务结算）",
          level: "prototype",
          evidence: "小组仿真项目：在 SAP 系统中实操双公司架构、公司间交易与月度结算。",
          links: [{ label: "仿真案例", href: "/cn/projects/sap-e2e-simulation/" }],
        },
        {
          id: "sap-modules",
          name: "MM / SD / PP / QM / EWM",
          level: "working",
          evidence: "在项目中接触，用于理解跨模块流程与集成需求；不作为独立实施能力表述。",
        },
      ],
    },
    {
      id: "data",
      title: "数据分析与企业 AI",
      items: [
        {
          id: "excel",
          name: "Excel 建模与分析",
          level: "practice",
          evidence: "联想：沙特新工厂投资预算汇总、成本测算与情景分析；各项目台账与 KPI 跟踪。",
        },
        {
          id: "tableau",
          name: "Tableau",
          level: "prototype",
          evidence: "欧洲 ERP 采用与劳动生产率三看板（Country & Time / Size & Industry / ERP and Productivity），基于 Eurostat 公开数据。",
          links: [{ label: "可视化展示", href: "/cn/#tableau" }],
        },
        {
          id: "sql",
          name: "SQL",
          level: "prototype",
          evidence: "JIMU Claw：基于 SQLite 的自然语言问数原型，用于生成与核对查询。",
          links: [{ label: "JIMU Claw", href: "/cn/projects/jimu-claw/" }],
        },
        {
          id: "python",
          name: "Python · Pandas",
          level: "working",
          evidence: "数据清洗与合并等基础处理；数据科学辅修课程训练。",
        },
        {
          id: "rag",
          name: "RAG 知识库 · NL2SQL",
          level: "prototype",
          evidence: "Dify、WeKnora、DB-GPT 原型；技源四地手册的 RAG + 内容校验工作流。",
          links: [{ label: "JIMU Claw", href: "/cn/projects/jimu-claw/" }],
        },
      ],
    },
    {
      id: "communication",
      title: "沟通与交付材料",
      items: [
        {
          id: "ppt",
          name: "PowerPoint 管理层材料",
          level: "practice",
          evidence: "佛山照明：把进度、风险、待决事项与下一步提炼为周度 / 双周汇报材料。",
        },
        {
          id: "docs",
          name: "操作手册 · SOP",
          level: "practice",
          evidence: "技源：美、澳、泰、港四地操作手册；佛山照明：项目 AI 使用 SOP。",
        },
        {
          id: "visio",
          name: "Visio 流程图",
          level: "working",
          evidence: "流程与泳道图绘制，用于流程梳理与项目沟通。",
        },
        {
          id: "english",
          name: "英文工作沟通",
          level: "practice",
          evidence: "技源全球推广：以英语推进跨国会议、文档与问题闭环。",
        },
      ],
    },
  ],
};
