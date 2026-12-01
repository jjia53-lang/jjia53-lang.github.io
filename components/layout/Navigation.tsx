"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavigationContent } from "@/types/content";

type NavigationProps = {
  navigation: NavigationContent;
  tone?: "default" | "ink";
  layout?: "row" | "column";
  onNavigate?: () => void;
};

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return pathname === href || pathname.startsWith(href);
}

export function Navigation({ navigation, tone = "default", layout = "row", onNavigate }: NavigationProps) {
  const pathname = usePathname() ?? "";
  return (
    <nav aria-label={navigation.ariaLabel}>
      <ul className={layout === "row" ? "flex items-center gap-0.5" : "flex flex-col gap-1"}>
        {navigation.items.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={[
                  "relative inline-flex min-h-11 items-center px-3 text-sm font-medium transition-site",
                  layout === "column" ? "w-full text-base" : "",
                  tone === "ink"
                    ? active
                      ? "text-white"
                      : "text-ink-muted hover:text-white"
                    : active
                      ? "text-foreground"
                      : "text-foreground-secondary hover:text-foreground",
                  active && layout === "row"
                    ? "after:absolute after:inset-x-3 after:bottom-2 after:h-px after:bg-current"
                    : "",
                ].join(" ")}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
