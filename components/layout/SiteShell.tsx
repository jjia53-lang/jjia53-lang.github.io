import type { ReactNode } from "react";
import type { SiteContent } from "@/types/content";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";

type SiteShellProps = {
  content: SiteContent;
  children: ReactNode;
  /** Homepage uses full-bleed hero; inner pages keep top offset for fixed header */
  variant?: "home" | "page";
};

export function SiteShell({
  content,
  children,
  variant = "page",
}: SiteShellProps) {
  return (
    <div className="flex min-h-full flex-col">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-md bg-primary px-4 py-2 text-sm font-medium text-foreground-inverse transition-transform focus:translate-y-0"
      >
        {content.locale === "cn" ? "跳到主要内容" : "Skip to main content"}
      </a>
      <Preloader displayName={content.profile.displayName} />
      <Header content={content} heroAtTop={variant === "home"} />
      <main
        id="main-content"
        tabIndex={-1}
        className={[
          "flex w-full flex-1 flex-col",
          variant === "home" ? "" : "container-site pt-24 pb-12 sm:pt-28 sm:pb-16",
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
