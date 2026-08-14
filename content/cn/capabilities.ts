import type { CapabilitiesContent } from "@/types/content";

export const capabilities: CapabilitiesContent = {
  eyebrow: "能力",
  title: "能力方向",
  description: "由新简历中的咨询方法、SAP 交付、数据分析与 AI 实践提炼。",
  items: [
    {
      id: "dx",
      title: "管理咨询与问题结构化",
      description: "结合产业经济学、数据分析与 TOGAF，把分散业务信息转化为问题优先级、管理议题和行动方案。",
    },
    {
      id: "erp",
      title: "ERP / SAP 咨询",
      description: "以 FICO、MM、Group Reporting 与 MDG 为基础，支持六大业务职能、制造成本和端到端流程交付。",
    },
    {
      id: "tech",
      title: "项目治理与转型执行",
      description: "通过 PMO、ROCI、UAT 与管理层材料推动责任闭环，并在跨国项目中承担流程讲解、培训与模块推进。",
    },
    {
      id: "data-ai",
      title: "数据与 AI 产品",
      description: "使用 Excel、SQL、Python / Pandas 与 RAG / NL2SQL 工作流支持数据分析、知识治理和原型验证。",
    },
  ],
};
