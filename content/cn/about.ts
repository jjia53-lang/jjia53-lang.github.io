import type { AboutContent } from "@/types/content";

export const about: AboutContent = {
  eyebrow: "关于我",
  title: "经济学背景，在项目现场学会企业系统",
  paragraphs: [
    "我在威斯康星大学麦迪逊分校读经济学、辅修数据科学。读书期间自学 SAP S/4HANA 的 FICO、MM、Group Reporting 与 MDG，并以 Freelance / Contract 身份参与了联想、技源和佛山照明的 SAP 项目。现参与麦禾创的欧洲客户项目。",
    "我的位置通常在业务和系统之间：把财务、运营、税务和 IT 各自的规则，整理成大家能决策、能执行、能追踪的东西。",
  ],
  principlesTitle: "我的工作方式",
  evidenceLabel: "在哪里体现",
  principles: [
    {
      id: "one-view",
      title: "先把信息放进同一张表",
      body: "讨论方案前，先让负责人、依赖、期限和版本可见。",
      evidence: "佛山照明的 ROCI 矩阵与需求台账",
    },
    {
      id: "baseline",
      title: "以标准为基线看差异",
      body: "先确认全球标准流程，再逐项识别本地差异。",
      evidence: "技源四地推广的 fit-to-standard",
    },
    {
      id: "tooling",
      title: "把重复工作做成工具",
      body: "批量、反复的工作搭成可复用流程，保留人工复核。",
      evidence: "技源手册的 RAG 工作流、佛山照明的本地知识库",
    },
  ],
  facts: [
    { label: "求职方向", value: "管理咨询 · 数字化转型 · ERP / SAP 咨询 · 企业 AI 与数据分析" },
    { label: "工作地点", value: "工作城市不限" },
    { label: "语言", value: "中文（母语）· 英文（可用于跨国项目会议与文档）" },
  ],
};
