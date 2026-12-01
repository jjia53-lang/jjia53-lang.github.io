import type { ReactNode } from "react";
import type { SiteContent } from "@/types/content";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

type SiteShellProps = {
  content: SiteContent;
  children: ReactNode;
  /** Homepage uses a full-bleed dark hero; inner pages get a top offset. */
  variant?: "home" | "page";
};

export function SiteShell({ content, children, variant = "page" }: SiteShellProps) {
  return (
    <div className="flex min-h-full flex-col">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-[3px] bg-primary px-4 py-2 text-sm font-medium text-white transition-transform focus:translate-y-0"
      >
        {content.navigation.skipLink}
      </a>
      <Header content={content} overInk={variant === "home"} />
      <main
        id="main-content"
        tabIndex={-1}
        className={[
          "flex w-full flex-1 flex-col outline-none",
          variant === "home" ? "" : "container-site pb-16 pt-24 sm:pb-24 sm:pt-28",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {children}
      </main>
      <Footer content={content} />
    </div>
  );
}
