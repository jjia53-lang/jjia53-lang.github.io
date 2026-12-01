import type { ProjectCaseStudy } from "@/types/content";

export const jimuClawCaseStudy: ProjectCaseStudy = {
  slug: "jimu-claw",
  title: "JIMU Claw / 积木 Claw",
  kind: "prototype",
  kindLabel: "个人项目 · 原型开发中",
  status: "开发中",
  overview:
    "一个面向 ERP 培训与咨询知识的企业 AI 原型：用 RAG 回答知识与流程问题，用 NL2SQL 回答经营数据问题，并把“可控性”提前设计进工作流。",
  snapshot: {
    problem: "ERP 知识散落、通用模型缺少来源，自然语言问数又容易写错 SQL 或口径。",
    role: "个人发起人：独立完成问题定义、双路径原型与输出控制 SOP。",
    result: "形成 RAG + NL2SQL 双路径框架与三段式校验；尚未上线，不报告业务效果。",
  },
  facts: [
    { label: "时间", value: "2026.05 — 至今" },
    { label: "我的角色", value: "个人发起人与原型设计者" },
    { label: "状态", value: "原型开发中，未上线，无真实用户" },
    { label: "工具", value: "Dify · WeKnora · DB-GPT · SQLite · Cursor" },
  ],
  statsTitle: "原型范围（不是效果指标）",
  stats: [
    { value: "3", label: "核心场景", note: "知识检索 · 流程问答 · 经营数据问数" },
    { value: "2", label: "原型路径", note: "RAG 与 NL2SQL" },
    { value: "3", label: "控制点", note: "上下文 · Prompt · 输出校验" },
    { value: "6", label: "知识对象类型" },
  ],
  diagram: {
    key: "jimu-architecture",
    title: "两条原型路径与三个控制点",
    caption:
      "架构示意：知识类问题走 RAG 路径并返回来源，数据类问题走 NL2SQL 路径；两条路径共用上下文、Prompt 与输出校验三个控制点。仅使用公开、虚构或脱敏样例。",
    labels: {
      laneA: "知识问答 · RAG",
      a1: "知识对象",
      a1sub: "SOP · 制度 · 权限 · 模块知识 · 测试资料 · 项目文档",
      a2: "检索召回",
      a2sub: "Dify · WeKnora",
      a3: "带来源的回答",
      laneB: "数据问数 · NL2SQL",
      b1: "自然语言问题",
      b2: "生成 SQL",
      b2sub: "DB-GPT",
      b3: "查询与解释",
      b3sub: "SQLite",
      controls: "控制点",
      k1: "上下文管理",
      k2: "Prompt 设计",
      k3: "输出校验",
      cross: "交叉验证：Coze · Codex",
      status: "原型 · 未上线",
    },
  },
  sections: [
    {
      id: "background",
      title: "背景",
      body:
        "ERP 项目的知识散落在 SOP、制度、权限说明、模块资料、测试案例和项目文档里，经营数据查询又依赖会写 SQL 的人。这个项目延续了我在技源（培训手册的 RAG 工作流）和佛山照明（本地知识库）中的做法，把它单独做成一个可以反复验证的原型。",
    },
    {
      id: "problem",
      title: "问题",
      items: [
        "普通关键字搜索连不上业务语义，例如同一流程在不同文档里叫法不同。",
        "通用大模型的回答缺少来源，难以判断是否可信。",
        "自然语言问数存在 SQL 写错和口径不一致的风险。",
      ],
    },
    {
      id: "role",
      title: "我的角色",
      body:
        "个人发起人与原型设计者：独立完成问题定义、工具选型、流程搭建和验证框架。",
      note: "边界：这是个人学习与产品探索，没有客户委托、交付团队或生产运维范围。",
    },
    {
      id: "method",
      title: "方法",
      items: [
        "先系统学习 Transformer / Attention 等基础机制，再做工具选型。",
        "把问题分成三类场景——知识检索、业务流程问答、经营数据问数——分别验证。",
        "两条路径独立搭建：RAG（Dify、WeKnora）与 NL2SQL（DB-GPT、SQLite）。",
        "在 Coze、Codex 等工具中做跨场景交叉验证。",
      ],
    },
    {
      id: "actions",
      title: "关键行动",
      items: [
        "把 SOP、制度、权限、模块知识、测试资料、项目文档 6 类内容整理为可检索、可维护的知识对象。",
        "用 Dify、WeKnora 搭建 RAG 检索与流程问答，拆分知识对象、召回与回答校验。",
        "用 DB-GPT、SQLite 与 Cursor 实现从自然语言解析、SQL 生成到结果解释的问数流程。",
        "沉淀上下文管理、Prompt 设计与输出校验三段式 SOP。",
      ],
    },
    {
      id: "deliverables",
      title: "交付物",
      items: [
        "覆盖知识问答与数据问数的双路径原型",
        "上下文 / Prompt / 输出校验 SOP",
        "6 类知识对象的整理与治理规则",
      ],
    },
    {
      id: "result",
      title: "当前结果",
      body:
        "已形成双路径原型框架和一套输出控制 SOP。原型尚未部署，没有真实用户、准确率、节省工时或商业收益数据，因此这里不报告业务效果。",
    },
    {
      id: "reflection",
      title: "反思与下一步",
      items: [
        "原型阶段的难点更多在知识对象怎么拆、来源怎么保留，而不只是选哪个模型。",
        "下一步需要一套固定的测试问题集，用来比较不同路径的回答质量，再决定是否做公开演示。",
      ],
    },
  ],
  tools: ["Dify", "WeKnora", "DB-GPT", "SQLite", "Cursor", "Coze", "Codex"],
  boundary:
    "个人原型。所列数字描述原型覆盖范围与验证动作，不代表企业级上线、模型训练、生产稳定性或已实现的业务收益。",
  confidentiality:
    "仅使用公开、虚构或脱敏样例；不接入客户生产系统，不上传客户文档、业务数据、账号、权限或系统配置。",
  demoUrl: null,
  githubUrl: null,
};
