import type { ContactContent } from "@/types/content";

export const contact: ContactContent = {
  eyebrow: "联系",
  title: "聊聊岗位、项目或合作",
  description:
    "欢迎就管理咨询、数字化转型、SAP 与企业 AI 相关的岗位或项目联系我。优先复制邮箱或发 LinkedIn；需要微信可在邮件里说明。",
  emailLabel: "邮箱",
  linkedinLabel: "LinkedIn",
  resumeLabel: "简历 PDF",
  wechatLabel: "微信",
  pageTitle: "联系我",
  pageDescription:
    "招聘、项目合作或职业交流，欢迎复制邮箱、发 LinkedIn，或用下方表单生成邮件草稿。需要微信请在邮件中说明。",
  channelsTitle: "联系方式",
  formTitle: "写一封邮件",
  formDescription:
    "填写后点击按钮，会用你的邮件客户端生成一封草稿，确认后由你发出。若未弹出客户端，请直接复制上方邮箱。",
  openFormLabel: "打开联系表单",
  noServiceNotice:
    "本站为静态网站，表单不会在服务器保存任何信息；发送将打开你的邮件客户端。更稳妥的方式是复制邮箱后自行发送。",
  privacyNoticeTitle: "隐私说明",
  privacyNotice:
    "你提供的信息只用于回复本次沟通，不会出售或转交第三方。",
  copyEmailLabel: "复制邮箱",
  copiedLabel: "已复制",
  form: {
    name: "姓名",
    email: "邮箱",
    company: "公司 / 机构",
    roleOrOpportunity: "职位或机会",
    message: "留言",
    submit: "生成邮件",
    submitting: "处理中…",
    requiredHint: "必填",
  },
  validation: {
    nameRequired: "请填写姓名。",
    emailRequired: "请填写邮箱。",
    emailInvalid: "请输入有效的邮箱地址。",
    messageRequired: "请填写留言内容。",
  },
  status: {
    mailtoOpened:
      "已尝试打开邮件客户端。如果没有弹出，请直接发邮件到上方地址。",
    submitSuccess: "消息已发送，我会尽快回复。",
    submitError: "发送失败，请稍后重试，或直接发邮件联系。",
    honeypotBlocked: "请求已处理。",
  },
  backToHomeLabel: "返回首页",
};
