import type { ContactContent } from "@/types/content";

export const contact: ContactContent = {
  eyebrow: "联系",
  title: "与我联系",
  description: "欢迎通过邮件、LinkedIn 或下方表单沟通招聘与合作机会。不展示手机号。",
  emailLabel: "邮箱",
  linkedinLabel: "LinkedIn",
  wechatLabel: "微信",
  wechatComingSoon: "微信二维码即将添加",
  pageTitle: "联系",
  pageDescription:
    "欢迎就招聘、合作或职业交流与我联系。请优先使用邮箱、LinkedIn 或联系表单。",
  channelsTitle: "联系方式",
  formTitle: "联系表单",
  formDescription:
    "填写下方信息后提交。若未配置在线表单服务，将通过邮件客户端发送。",
  noServiceNotice:
    "当前未配置在线表单服务。提交将尝试打开您的邮件客户端；也可直接通过邮箱或 LinkedIn 联系。",
  privacyNoticeTitle: "隐私说明",
  privacyNotice:
    "您提交的信息仅用于回复招聘、合作或职业交流相关询问，不会出售给第三方，也不会收集与沟通无关的个人信息。",
  form: {
    name: "姓名",
    email: "邮箱",
    company: "公司 / 机构",
    roleOrOpportunity: "职位或机会类型",
    message: "留言",
    submit: "发送",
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
      "已尝试打开邮件客户端。若未自动打开，请直接发送邮件或通过 LinkedIn 联系。",
    submitSuccess: "消息已成功发送，我会尽快回复。",
    submitError: "发送失败，请稍后重试，或直接通过邮箱 / LinkedIn 联系。",
    honeypotBlocked: "请求已处理。",
  },
  backToHomeLabel: "返回首页",
};
