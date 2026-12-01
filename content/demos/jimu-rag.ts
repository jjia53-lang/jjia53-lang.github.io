import type { Locale } from "@/types";

/**
 * Static, offline RAG preview for the JIMU Claw case study.
 * No API keys — answers come from a fixed script that mirrors the
 * retrieval → cite → answer flow built on WeKnora / Dify prototypes.
 * Knowledge excerpts are fictional / anonymized ERP training content only.
 */
export type RagDemoSource = {
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  score: number;
};

export type RagDemoItem = {
  id: string;
  /** Shown as a chip above the chat. */
  question: Record<Locale, string>;
  /** Which prototype path this question exercises. */
  path: "rag" | "nl2sql";
  answer: Record<Locale, string>;
  sources: RagDemoSource[];
};

export type RagDemoCopy = {
  title: string;
  subtitle: string;
  badge: string;
  askHint: string;
  pathRag: string;
  pathNl2sql: string;
  sourcesLabel: string;
  typingLabel: string;
  offlineNote: string;
  resetLabel: string;
};

export const jimuRagDemoCopy: Record<Locale, RagDemoCopy> = {
  cn: {
    title: "知识库问答预览",
    subtitle: "基于 WeKnora 原型路径的静态演示：点选问题 → 模拟检索 → 带来源回答。不调用任何 API。",
    badge: "离线演示",
    askHint: "点选一个预设问题",
    pathRag: "知识问答 · RAG",
    pathNl2sql: "数据问数 · NL2SQL",
    sourcesLabel: "检索到的来源",
    typingLabel: "正在检索知识对象…",
    offlineNote: "本演示只回答下方预设问题；内容为虚构 / 脱敏的 ERP 培训样例，不含客户数据。",
    resetLabel: "清除对话",
  },
  en: {
    title: "Knowledge-base Q&A preview",
    subtitle: "Static demo of the WeKnora prototype path: pick a question → simulated retrieval → answer with sources. No API calls.",
    badge: "Offline demo",
    askHint: "Pick a preset question",
    pathRag: "Knowledge Q&A · RAG",
    pathNl2sql: "Data Q&A · NL2SQL",
    sourcesLabel: "Retrieved sources",
    typingLabel: "Retrieving knowledge objects…",
    offlineNote: "This demo only answers the preset questions below. Content is fictional / anonymized ERP training material — no client data.",
    resetLabel: "Clear chat",
  },
};

export const jimuRagDemoItems: RagDemoItem[] = [
  {
    id: "po-approval",
    path: "rag",
    question: {
      cn: "采购订单金额超过多少需要二级审批？",
      en: "What PO amount triggers a second-level approval?",
    },
    answer: {
      cn: "按《采购审批矩阵 V3》口径：不含税金额 ≥ 50,000 元时，需经采购经理审批后再提交财务复核；≥ 200,000 元另需事业部负责人会签。演示环境不连接真实审批流，以上阈值仅来自培训样例文档。",
      en: "Per the sample Procurement Approval Matrix V3: PO net amount ≥ 50,000 requires Purchasing Manager approval before Finance review; ≥ 200,000 also needs BU head countersignature. This demo does not connect to a live workflow — thresholds come only from training sample docs.",
    },
    sources: [
      {
        title: {
          cn: "SOP · 采购审批矩阵 V3（样例）",
          en: "SOP · Procurement Approval Matrix V3 (sample)",
        },
        excerpt: {
          cn: "金额档位：0–50k 采购员；50k–200k 采购经理；≥200k 事业部负责人 + 财务复核。",
          en: "Bands: 0–50k buyer; 50k–200k Purchasing Manager; ≥200k BU head + Finance review.",
        },
        score: 0.91,
      },
      {
        title: {
          cn: "权限说明 · MM 采购角色",
          en: "Access note · MM purchasing roles",
        },
        excerpt: {
          cn: "角色 Z_BUYER_L2 对应采购经理审批；Z_BU_HEAD 用于事业部会签。",
          en: "Role Z_BUYER_L2 maps to Purchasing Manager approval; Z_BU_HEAD for BU countersignature.",
        },
        score: 0.78,
      },
    ],
  },
  {
    id: "gr-ir",
    path: "rag",
    question: {
      cn: "收货与发票校验不一致时，应先查哪个事务码？",
      en: "Which transaction should I check first when GR and invoice don't match?",
    },
    answer: {
      cn: "培训手册建议先用 MIRO / MIR4 核对发票校验状态，再用 MB51 或 ME23N 对照收货与采购订单行项目数量、金额与税码。若差异来自价格条件，再打开 MEK31 / 条件记录排查。本回答只引用脱敏样例，不代表某客户系统配置。",
      en: "The training guide starts with MIRO / MIR4 for invoice status, then MB51 or ME23N to compare GR and PO line quantity, amount and tax code. For pricing-condition gaps, open MEK31 / condition records next. This answer cites anonymized samples only — not a client system.",
    },
    sources: [
      {
        title: {
          cn: "异常排查 · GR/IR 差异清单（样例）",
          en: "Troubleshooting · GR/IR variance checklist (sample)",
        },
        excerpt: {
          cn: "顺序：发票状态 → 收货数量 → PO 价格条件 → 税码 → 账户分配。",
          en: "Order: invoice status → GR qty → PO pricing → tax code → account assignment.",
        },
        score: 0.88,
      },
      {
        title: {
          cn: "模块知识 · MM–FI 集成要点",
          en: "Module note · MM–FI integration",
        },
        excerpt: {
          cn: "GR/IR 清算科目用于收货与发票时点差异；月结前需清理长期挂账。",
          en: "The GR/IR clearing account holds timing gaps between receipt and invoice; clear aged items before period close.",
        },
        score: 0.74,
      },
    ],
  },
  {
    id: "nl2sql-open-po",
    path: "nl2sql",
    question: {
      cn: "本月还有多少未清采购订单金额？（样例库）",
      en: "How much open PO value remains this month? (sample DB)",
    },
    answer: {
      cn: "在样例 SQLite 库中，按 `po_header.status = 'OPEN'` 且 `doc_date` 落在本月统计：未清金额合计 **1,284,500.00**（本位币）。生成 SQL 已经过白名单表校验；结果仅用于演示 NL2SQL 路径，不是真实经营数据。",
      en: "In the sample SQLite DB, rows with `po_header.status = 'OPEN'` and `doc_date` in the current month sum to **1,284,500.00** (local currency). The generated SQL passed a table allow-list check. Figures are for the NL2SQL path demo only — not live business data.",
    },
    sources: [
      {
        title: {
          cn: "生成 SQL（只读 · 白名单）",
          en: "Generated SQL (read-only · allow-listed)",
        },
        excerpt: {
          cn: "SELECT SUM(net_amount) FROM po_header WHERE status='OPEN' AND doc_date >= date('now','start of month');",
          en: "SELECT SUM(net_amount) FROM po_header WHERE status='OPEN' AND doc_date >= date('now','start of month');",
        },
        score: 0.95,
      },
      {
        title: {
          cn: "输出校验 · 口径说明",
          en: "Output check · definition note",
        },
        excerpt: {
          cn: "未清 = 状态 OPEN；金额 = 不含税净额；不含已删除行项目。",
          en: "Open = status OPEN; amount = net of tax; deleted lines excluded.",
        },
        score: 0.82,
      },
    ],
  },
  {
    id: "knowledge-boundary",
    path: "rag",
    question: {
      cn: "知识库回答时如何控制幻觉？",
      en: "How does the knowledge base keep answers from hallucinating?",
    },
    answer: {
      cn: "原型在三条控制点上约束输出：① 上下文只注入检索到的知识对象；② Prompt 要求“无来源则明确说不知道”；③ 输出校验检查是否出现未授权 T-Code / 金额 / 客户名。正式回答默认只使用 `approved` 来源；AI 草稿降权并显式标记。",
      en: "The prototype constrains output at three control points: (1) context only injects retrieved knowledge objects; (2) the prompt requires “say you don’t know” when sources are missing; (3) output checks block unauthorized T-codes / amounts / client names. Live answers default to `approved` sources; AI drafts are down-ranked and labeled.",
    },
    sources: [
      {
        title: {
          cn: "SOP · 上下文 / Prompt / 输出校验",
          en: "SOP · Context / Prompt / Output checks",
        },
        excerpt: {
          cn: "无来源断言率目标为 0；虚假 T-Code 为 0；引用覆盖率 100%。",
          en: "Targets: zero unsourced claims, zero invented T-codes, 100% citation coverage.",
        },
        score: 0.9,
      },
      {
        title: {
          cn: "知识治理 · source_type 与 approval_status",
          en: "Knowledge governance · source_type & approval_status",
        },
        excerpt: {
          cn: "source_type：官方 / 制度 / 项目交付 / 顾问经验 / AI 草稿；approval_status：draft → approved。",
          en: "source_type: official / policy / delivery / consultant / AI draft; approval_status: draft → approved.",
        },
        score: 0.81,
      },
    ],
  },
];
