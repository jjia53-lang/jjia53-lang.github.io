import type { ProjectCaseStudy } from "@/types/content";

export const jimuClawCaseStudy: ProjectCaseStudy = {
  slug: "jimu-claw",
  title: "JIMU Claw / 积木 Claw",
  status: "开发中",
  coverImage: "/projects/jimu-claw-cover.png",
  coverAlt: "JIMU Claw 企业 AI 知识库产品封面示意",
  overview:
    "面向 ERP 培训与企业咨询场景的知识治理与智能问数原型，聚焦核心业务场景检索、流程问答、数据问答，以及从输入上下文到结果校验的可控 AI 工作流。",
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
    "本产品为个人探索项目，展示方向与能力结构，不包含客户机密数据。",
  demoUrl: null,
  githubUrl: null,
  demoLabel: "在线演示",
  githubLabel: "GitHub",
  deliverableImages: [],
};
