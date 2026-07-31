import type { ContactContent } from "@/types/content";

export const contact: ContactContent = {
  eyebrow: "Contact",
  title: "Get in touch",
  description:
    "Please reach out by email, LinkedIn, or the contact form. Phone number is not listed.",
  emailLabel: "Email",
  linkedinLabel: "LinkedIn",
  wechatComingSoon: "WeChat QR code coming soon",
  pageTitle: "Contact",
  pageDescription:
    "I welcome messages about recruiting, collaboration, or professional conversations. Prefer email, LinkedIn, or the form below.",
  channelsTitle: "Contact channels",
  formTitle: "Contact form",
  formDescription:
    "Complete the form to get in touch. If no online form service is configured, your email client will be used as a fallback.",
  noServiceNotice:
    "No online form service is configured. Submitting will try to open your email client. You can also reach me directly by email or LinkedIn.",
  privacyNoticeTitle: "Privacy notice",
  privacyNotice:
    "Information you submit is used only to reply to recruiting, collaboration, or professional inquiries. It is not sold to third parties, and unnecessary personal data is not collected.",
  form: {
    name: "Name",
    email: "Email",
    company: "Company / Organization",
    roleOrOpportunity: "Role or Opportunity",
    message: "Message",
    submit: "Send message",
    submitting: "Processing…",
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
      "Your email client should open with a draft. If it does not, please email me directly or reach out on LinkedIn.",
    submitSuccess: "Your message was sent successfully. I will reply as soon as I can.",
    submitError:
      "Something went wrong. Please try again later, or contact me by email or LinkedIn.",
    honeypotBlocked: "Request processed.",
  },
  backToHomeLabel: "Back to home",
};
