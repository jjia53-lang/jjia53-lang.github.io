import type { ContactContent } from "@/types/content";

export const contact: ContactContent = {
  eyebrow: "Contact",
  title: "Let's talk about a role or a project",
  description:
    "I'm interested in consulting, digital transformation, SAP and enterprise AI roles and projects. Copy the email or message me on LinkedIn first; if you need WeChat, say so in the email.",
  emailLabel: "Email",
  linkedinLabel: "LinkedIn",
  resumeLabel: "Resume (PDF)",
  wechatLabel: "WeChat",
  pageTitle: "Contact",
  pageDescription:
    "For recruiting, project collaboration or a career conversation, copy the email, message me on LinkedIn, or use the form below to draft a message. Ask for WeChat in the email if you need it.",
  channelsTitle: "Channels",
  formTitle: "Write an email",
  formDescription:
    "Fill in the form and press the button — your email app opens with a draft you can review and send. If nothing opens, copy the email above and write directly.",
  openFormLabel: "Open contact form",
  noServiceNotice:
    "This is a static site: nothing is stored on a server. Sending opens your own email client. Copying the email is the most reliable path.",
  privacyNoticeTitle: "Privacy",
  privacyNotice:
    "Anything you share is used only to reply to you. It is never sold or passed to third parties.",
  copyEmailLabel: "Copy email",
  copiedLabel: "Copied",
  form: {
    name: "Name",
    email: "Email",
    company: "Company / organization",
    roleOrOpportunity: "Role or opportunity",
    message: "Message",
    submit: "Create email",
    submitting: "Working…",
    requiredHint: "Required",
  },
  validation: {
    nameRequired: "Please enter your name.",
    emailRequired: "Please enter your email.",
    emailInvalid: "Please enter a valid email address.",
    messageRequired: "Please enter a message.",
  },
  status: {
    mailtoOpened:
      "Your email app should have opened. If it didn't, email me directly at the address above.",
    submitSuccess: "Message sent — I'll reply soon.",
    submitError: "Something went wrong. Please try again or email me directly.",
    honeypotBlocked: "Request processed.",
  },
  backToHomeLabel: "Back to home",
};
