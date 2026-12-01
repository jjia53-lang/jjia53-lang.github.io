import type { NavigationContent } from "@/types/content";

export const navigation: NavigationContent = {
  ariaLabel: "主导航",
  footerAriaLabel: "页脚导航",
  footerTagline: "管理咨询 · 数字化转型 · ERP / SAP · 企业 AI",
  resumeLabel: "下载简历",
  openMenuLabel: "打开菜单",
  closeMenuLabel: "关闭菜单",
  skipLink: "跳到主要内容",
  languageLabel: "语言切换",
  items: [
    { id: "projects", href: "/cn/#projects", label: "项目案例" },
    { id: "tableau", href: "/cn/#tableau", label: "可视化" },
    { id: "experience", href: "/cn/#experience", label: "经历" },
    { id: "about", href: "/cn/#about", label: "关于我" },
    { id: "skills", href: "/cn/#skills", label: "能力" },
    { id: "contact", href: "/cn/#contact", label: "联系" },
  ],
};
