import type { ProjectCaseStudy } from "@/types/content";

export const sapE2eSimulationCaseStudy: ProjectCaseStudy = {
  slug: "sap-e2e-simulation",
  title: "SAP 端到端业务仿真",
  coverImage: "/projects/sap-e2e-cover.png",
  coverAlt: "SAP 端到端业务流程仿真封面示意",
  overview:
    "以快消企业为案例，设计北京与上海双公司经营架构，并搭建采购、生产、销售、库存与财务结算的端到端流程。",
  businessContext: {
    title: "业务背景",
    body:
      "模拟快消企业在多法人、多区域运营下的组织、利润中心、公司间交易与跨区域协同机制。",
  },
  myRole: {
    title: "我的角色",
    body: "负责端到端流程设计、财务科目与成本核算逻辑梳理，以及跨公司结算分析。",
  },
  keyActivities: {
    title: "关键工作",
    items: [
      "设计北京与上海双公司经营架构，包括组织结构、利润中心与公司间交易机制。",
      "搭建采购、生产、销售、库存和财务结算端到端流程。",
      "分析跨公司转储、半成品销售、收入确认和月度结算。",
      "设计财务科目体系、成本核算逻辑和利润分析框架。",
    ],
  },
  quantifiedOutcomes: {
    title: "成果",
    items: [
      "双公司法人架构与利润中心设计",
      "端到端业务流程覆盖采购至财务结算",
      "跨公司交易与结算分析框架",
    ],
  },
  capabilitiesDemonstrated: {
    title: "能力体现",
    items: [
      "SAP",
      "Business Process Design",
      "Finance & Controlling",
      "Intercompany Transactions",
    ],
  },
  confidentialityNotice:
    "本案例为教学仿真项目，不包含真实客户数据或内部经营信息。",
  deliverableImages: [],
};
