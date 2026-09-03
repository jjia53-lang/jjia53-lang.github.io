import type { ProjectCaseStudy } from "@/types/content";

export const jimuClawCaseStudy: ProjectCaseStudy = {
  slug: "jimu-claw",
  title: "JIMU Claw / 积木 Claw",
  status: "开发中",
  coverImage: "/projects/jimu-claw-cover.png",
  coverAlt: "JIMU Claw 企业 AI 知识库产品封面示意",
  overview:
    "面向 ERP 培训与咨询知识场景的个人 AI 产品原型，验证 RAG 检索、流程问答与 NL2SQL 两条路径，并把可控性前置到工作流设计。",
  readingTime: "约 70 秒",
  context: {
    title: "Context｜问题情境",
    body:
      "ERP 知识散落在 SOP、制度、权限、模块资料、测试材料和项目文档中；普通搜索难以连接业务语义，通用大模型回答又缺少来源与结果校验。",
  },
  role: {
    title: "Role｜我的角色",
    body:
      "个人发起人兼原型设计者，独立完成问题定义、工具选型、流程搭建和验证框架。项目没有客户委托、交付团队或生产运维范围。",
  },
  action: {
    title: "Action｜关键行动",
    items: [
      "用 Dify、WeKnora 搭建 RAG 检索与流程问答路径，拆分知识对象、召回和回答校验。",
      "用 DB-GPT、SQLite 与 Cursor 探索 NL2SQL，从自然语言解析、查询生成到结果解释。",
      "建立上下文、提示词、输出校验 3 个控制点，并用 Coze 与 Codex 做交叉检查。",
    ],
  },
  result: {
    title: "Result｜当前结果",
    items: [
      "形成覆盖知识问答与数据问答的双路径原型框架，并沉淀一套三段式输出控制 SOP。",
      "当前仍为开发中原型，尚未生产部署，也没有真实用户、准确率、节省工时或商业收益数据；因此不将探索结果表述为业务成效。",
    ],
  },
  evidence: {
    title: "Evidence｜量化证据",
    items: [
      "2 条原型路径｜RAG 知识/流程问答 + NL2SQL 数据问答。",
      "3 个控制点｜上下文管理、提示词设计、输出校验。",
      "6 类知识对象｜SOP、制度、权限、模块知识、测试资料、项目文档。",
      "7 项工具验证｜Dify、WeKnora、DB-GPT、SQLite、Cursor、Coze、Codex。",
    ],
  },
  personalBoundary:
    "个人边界：这是个人学习与产品探索，证据反映原型覆盖范围和验证动作，不代表企业级上线、模型训练、生产稳定性或已实现的业务收益。",
  positioning:
    "面向 ERP 培训和企业咨询场景的知识治理、流程问答与 NL2SQL 原型。",
  myRole: {
    title: "产品定位",
    body:
      "把 SOP、制度、权限、模块知识、测试资料与项目文档组织为可检索、可问答、可查询的数据与知识入口。",
  },
  coreFeatures: [
    "核心业务场景知识检索",
    "业务流程问答",
    "数据问答与 Natural Language to SQL",
    "SOP、制度与权限知识治理",
    "模块知识、测试资料与项目文档治理",
    "上下文、提示词与输出校验 SOP",
  ],
  technologies: ["Dify", "WeKnora", "DB-GPT", "SQLite", "Cursor", "Coze", "Codex"],
  keyActivities: {
    title: "核心功能",
    items: [
      "学习 Transformer 与 Attention 机制，并用 Dify、WeKnora 构建 RAG 知识检索与业务流程问答原型。",
      "结合 DB-GPT、SQLite 与 Cursor 探索 NL2SQL，从自然语言解析到数据查询与结果解释。",
      "建立上下文管理、提示词设计和输出校验 SOP，提升知识回答与数据结果的可控性。",
      "使用 Coze 与 Codex 进行交叉验证，持续测试不同企业知识与数据问答路径。",
    ],
  },
  capabilitiesDemonstrated: {
    title: "能力体现",
    items: [
      "AI Product",
      "Enterprise Knowledge",
      "RAG",
      "Natural Language to SQL",
      "ERP Training",
      "Context Management",
      "Prompt Design",
      "Output Validation",
    ],
  },
  confidentialityNotice:
    "保密处理：仅使用公开、虚构或脱敏样例验证；不接入客户生产系统，不上传客户文档、业务数据、账号、权限或系统配置。任何后续演示素材均须先去标识化并通过人工复核。",
  stats: [
    { label: "原型路径", value: "2" },
    { label: "控制点", value: "3" },
    { label: "知识对象", value: "6" },
    { label: "验证工具", value: "7" },
  ],
  demoUrl: null,
  githubUrl: null,
  demoLabel: "在线演示",
  githubLabel: "GitHub",
  deliverableImages: [],
};
