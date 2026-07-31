import type { ConsultingToolkitContent } from "@/types/content";

export const consultingToolkit: ConsultingToolkitContent = {
  eyebrow: "方法与工具",
  title: "咨询能力与转型方法论",
  introduction:
    "我将管理咨询中的问题结构化、业务流程分析、项目治理和管理层沟通，与 ERP、数据治理和企业架构方法结合，用于支持企业数字化转型从问题识别、方案设计到实施落地的完整过程。",
  expandLabel: "查看详情",
  collapseLabel: "收起详情",
  lifecycleTitle: "转型工作路径",
  deliverablesLabel: "交付物与治理产出",
  additionalToolsLabel: "附加工具",
  lifecycle: [
    { id: "frame", label: "问题识别" },
    { id: "diagnose", label: "现状诊断" },
    { id: "design", label: "架构与方案设计" },
    { id: "govern", label: "路线图与项目治理" },
    { id: "implement", label: "实施与测试" },
    { id: "track", label: "数据与绩效跟踪" },
  ],
  categories: [
    {
      id: "strategy",
      title: "战略分析与结构化问题解决",
      description:
        "通过问题定义、假设驱动分析、利益相关方分析和差距评估，将复杂且分散的业务问题拆解为可验证的议题、优先级和行动路径。",
      proficiencyLabel: "项目实践中应用",
      coreSkills: [
        "问题定义与问题陈述",
        "Issue Tree",
        "MECE 结构化拆解",
        "Hypothesis-driven analysis",
        "Root Cause Analysis",
        "Stakeholder Analysis",
        "Gap Analysis",
        "Roadmap Design",
      ],
      supportingSkills: [
        "Business Capability Analysis",
        "Current State / Target State Analysis",
        "Prioritization Matrix",
        "Executive Communication",
        "Value Chain Analysis",
        "Change Impact Analysis",
        "Change Management Awareness",
        "Transformation Roadmap",
        "Benefits Tracking",
        "KPI Framework",
        "Executive Storytelling",
        "Data-driven Decision Support",
      ],
    },
    {
      id: "architecture",
      title: "企业架构与转型方法",
      description:
        "从企业架构、SAP 转型原则和实施路径视角，理解业务能力、系统边界、数据流与转型路线之间的关系。",
      proficiencyLabel: "熟悉并具备项目接触",
      coreSkills: [
        "TOGAF 4A / Enterprise Architecture",
        "Business Capability Mapping",
        "Target Operating Model",
        "End-to-End Process Thinking",
        "SAP Clean Core",
        "Greenfield / Fit-to-Standard",
      ],
      topics: [
        {
          id: "togaf",
          title: "TOGAF 4A / Enterprise Architecture",
          description:
            "理解 Business Architecture、Data Architecture、Application Architecture 和 Technology Architecture 的分层逻辑，并可使用架构视角分析业务能力、系统边界、数据流和转型路线。",
          tags: ["企业架构", "转型规划"],
        },
        {
          id: "capability",
          title: "Business Capability Mapping",
          description:
            "将企业战略和业务目标映射为核心业务能力，用于识别能力差距、系统支撑关系和投资优先级。",
        },
        {
          id: "tom",
          title: "Target Operating Model",
          description:
            "从组织、流程、人员、数据、系统和治理机制等维度分析目标运营模式。",
        },
        {
          id: "e2e",
          title: "End-to-End Process Thinking",
          description:
            "以端到端业务流程而不是单一部门或系统模块为分析对象，识别跨部门断点、职责边界和数据衔接问题。",
        },
        {
          id: "clean-core",
          title: "SAP Clean Core",
          description:
            "理解通过标准化核心、控制定制开发、解耦扩展和规范接口，降低 SAP 系统复杂度并提升后续升级能力的原则。",
          tags: ["SAP 转型"],
        },
        {
          id: "transformation-path",
          title: "Greenfield / Fit-to-Standard",
          description:
            "在全球 ERP 推广项目中接触 Greenfield 与 Fit-to-Standard 方法，围绕全球模板、区域本地化、业务场景和测试范围支持方案落地。",
          tags: ["实施路径"],
        },
      ],
      supportingSkills: [
        "Operating Model Analysis",
        "Governance Model",
        "Process Diagnosis",
      ],
    },
    {
      id: "governance",
      title: "项目治理与流程设计",
      description:
        "通过项目计划、里程碑、依赖关系、风险和交付物管理推动项目闭环，并使用泳道图、流程图和 As-Is / To-Be 方法明确职责边界和业务流程。",
      proficiencyLabel: "项目实践中应用",
      coreSkills: [
        "Project Planning",
        "Gantt Chart",
        "RAID / Issue / Risk Tracking",
        "ROCI",
        "Swimlane Diagram",
        "As-Is / To-Be Process Design",
        "UAT Planning and Tracking",
        "Executive Status Reporting",
      ],
      supportingSkills: [
        "Work Breakdown Structure",
        "Milestone Management",
        "Dependency Tracking",
        "Action Tracking",
        "Deliverable Tracking",
        "Workshop Facilitation",
        "Meeting Governance",
        "Business Process Modeling",
        "Process Hierarchy",
        "BPMN Awareness",
        "RAID Management",
      ],
      deliverables: [
        "甘特图",
        "泳道图",
        "业务流程图",
        "Issue List",
        "Risk Register",
        "ROCI",
        "UAT Tracker",
        "Management Dashboard",
        "Executive Steering Materials",
      ],
    },
    {
      id: "data",
      title: "数据治理、分析与企业 AI",
      description:
        "使用 Python、SQL 与 Excel 支持数据清洗、核对和分析，并结合 MDG、RAG 与 AI 内容校验方法理解主数据、知识和企业数据治理问题。",
      proficiencyLabel: "业务分析与数据治理支持",
      coreSkills: [
        "Python · Pandas",
        "SQL 查询与核对",
        "Data Quality Checks",
        "Master Data Governance",
        "Metric Definition",
        "RAG Knowledge Retrieval",
        "AI Content Validation",
        "Management Reporting",
      ],
      supportingSkills: [
        "数据清洗与合并",
        "Exploratory Data Analysis",
        "自动化基础数据处理",
        "Join / Aggregation",
        "业务指标提取",
        "Data Standardization",
        "Data Ownership",
        "Data Lineage Awareness",
        "Reconciliation",
        "Data Issue Tracking",
        "Trend Analysis",
        "Drill-down Analysis",
        "Executive Data Presentation",
      ],
    },
    {
      id: "erp",
      title: "ERP、SAP 与咨询交付",
      description:
        "以 SAP FICO 为主要能力，并结合 Group Reporting、MDG 与多模块项目接触，使用常见咨询交付工具支持方案沟通、流程梳理和文档沉淀。",
      proficiencyLabel: "项目实践与业务理解",
      coreSkills: [
        "SAP FICO",
        "SAP Group Reporting",
        "SAP MDG",
        "SAP S/4HANA Transformation",
        "Global ERP Rollout",
        "PowerPoint",
        "Excel",
        "Visio",
        "Word",
      ],
      topics: [
        {
          id: "sap-fico",
          title: "SAP FICO",
          description: "主要 SAP 能力，覆盖财务场景梳理、需求转化与项目交付协同。",
          tags: ["主要能力"],
        },
        {
          id: "sap-gr-mdg",
          title: "SAP Group Reporting / MDG",
          description:
            "通过自学与项目实践支持集团合并报表和主数据治理相关需求分析与闭环。",
          tags: ["项目实践"],
        },
        {
          id: "sap-exposure",
          title: "项目接触模块",
          description:
            "在项目中接触 SAP MM、SD、PP、QM、EWM，以及 UAT、主数据和系统集成相关工作；不作为独立实施专家能力表述。",
          tags: ["项目接触"],
        },
        {
          id: "ppt",
          title: "PowerPoint",
          description:
            "Storyline 设计、管理层汇报、幻灯片结构与数据叙事，用于支持执行层沟通。",
        },
        {
          id: "excel",
          title: "Excel",
          description:
            "数据清洗、透视表、KPI 跟踪、核对、项目台账和基础建模。",
        },
        {
          id: "word",
          title: "Word",
          description:
            "咨询报告、会议纪要、需求文档、蓝图文档与治理材料。",
        },
        {
          id: "visio",
          title: "Visio",
          description:
            "流程映射、泳道图、系统架构图与集成关系图，服务流程诊断与项目沟通。",
        },
        {
          id: "cursor",
          title: "Cursor",
          description:
            "AI 辅助原型、静态网站开发与内部工具快速试验。",
        },
        {
          id: "enterprise-ai",
          title: "Dify / WeKnora / DB-GPT",
          description:
            "用于 RAG 知识检索、流程问答、NL2SQL 与企业 AI 工作流原型验证。",
        },
      ],
      supportingSkills: [
        "SAP MM / SD / PP / QM / EWM",
        "SAP Group Reporting",
        "SAP MDG",
        "UAT",
        "Master Data",
        "Systems Integration",
      ],
      additionalTools: [],
    },
  ],
};
