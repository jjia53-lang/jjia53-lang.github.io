import type { NavigationContent } from "@/types/content";

export const navigation: NavigationContent = {
  ariaLabel: "主导航",
  footerAriaLabel: "页脚导航",
  footerTagline: "管理咨询 · 数字化转型 · SAP",
  footerRights: "保留所有权利。",
  resumeLabel: "简历",
  openMenuLabel: "打开菜单",
  closeMenuLabel: "关闭菜单",
  items: [
    { id: "about", href: "/cn/#about", label: "关于" },
    { id: "education", href: "/cn/#education", label: "教育" },
    { id: "experience", href: "/cn/experience/", label: "经历" },
    { id: "projects", href: "/cn/projects/", label: "项目" },
    { id: "toolkit", href: "/cn/#toolkit", label: "能力" },
    { id: "contact", href: "/cn/contact/", label: "联系" },
  ],
};
