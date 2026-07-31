"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/types";
import { switchLocalePath } from "@/lib/i18n";

type LanguageSwitcherProps = {
  locale: Locale;
  className?: string;
  tone?: "default" | "hero";
  onNavigate?: () => void;
};

export function LanguageSwitcher({
  locale,
  className = "",
  tone = "default",
  onNavigate,
}: LanguageSwitcherProps) {
  const pathname = usePathname();
  const target: Locale = locale === "cn" ? "en" : "cn";
  const href = switchLocalePath(pathname, target);

  const options: Array<{ locale: Locale; label: string; hrefLang: string }> = [
    { locale: "cn", label: "中文", hrefLang: "zh-CN" },
    { locale: "en", label: "EN", hrefLang: "en" },
  ];

  const shell =
    tone === "hero"
      ? "border-white/20 bg-white/5"
      : "border-border bg-background-muted";
  const active =
    tone === "hero"
      ? "bg-white/15 text-hero-text"
      : "bg-surface text-foreground shadow-sm";
  const idle =
    tone === "hero"
      ? "text-hero-muted hover:text-hero-text"
      : "text-foreground-muted hover:text-foreground";

  return (
    <div
      className={["inline-flex items-center rounded-sm border p-0.5", shell, className]
        .filter(Boolean)
        .join(" ")}
      role="group"
      aria-label={locale === "cn" ? "语言切换" : "Language"}
    >
      {options.map((option) => {
        const isActive = option.locale === locale;
        const optionHref =
          option.locale === locale ? pathname : switchLocalePath(pathname, option.locale);

        if (isActive) {
          return (
            <span
              key={option.locale}
              className={[
                "inline-flex min-h-11 min-w-11 items-center justify-center rounded-[3px] px-3 text-xs font-semibold",
                active,
              ].join(" ")}
              aria-current="true"
            >
              {option.label}
            </span>
          );
        }

        return (
          <Link
            key={option.locale}
            href={option.locale === target ? href : optionHref}
            hrefLang={option.hrefLang}
            onClick={onNavigate}
            className={[
              "inline-flex min-h-11 min-w-11 items-center justify-center rounded-[3px] px-3 text-xs font-medium transition-site",
              idle,
            ].join(" ")}
          >
            {option.label}
          </Link>
        );
      })}
    </div>
  );
}
