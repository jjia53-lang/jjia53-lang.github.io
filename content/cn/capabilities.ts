import type { CapabilitiesContent } from "@/types/content";

export const capabilities: CapabilitiesContent = {
  eyebrow: "能力",
  title: "能力方向",
  description: "由新简历中的咨询方法、SAP 交付、数据分析与 AI 实践提炼。",
  items: [
    {
      id: "dx",
      title: "管理咨询与问题结构化",
      description: "使用议题拆解、优先级排序与管理层沟通，将分散问题转化为行动建议。",
    },
    {
      id: "erp",
      title: "ERP / SAP 咨询",
      description: "以 FICO 为基础，结合 Group Reporting、MDG、制造成本与端到端流程理解支持交付。",
    },
    {
      id: "tech",
      title: "项目治理与转型执行",
      description: "通过 PMO、ROCI、风险与交付物台账、UAT 和管理层材料推动责任闭环。",
    },
    {
      id: "data-ai",
      title: "数据与 AI 产品",
      description: "使用 SQL、Python / Pandas 与企业 AI 工作流支持分析、知识治理和原型验证。",
    },
  ],
};
