"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/types";
import { switchLocalePath } from "@/lib/i18n";

type LanguageSwitcherProps = {
  locale: Locale;
  label: string;
  tone?: "default" | "ink";
  onNavigate?: () => void;
};

const options: Array<{ locale: Locale; label: string; hrefLang: string; name: string }> = [
  { locale: "cn", label: "中文", hrefLang: "zh-CN", name: "中文" },
  { locale: "en", label: "EN", hrefLang: "en", name: "English" },
];

export function LanguageSwitcher({ locale, label, tone = "default", onNavigate }: LanguageSwitcherProps) {
  const pathname = usePathname() ?? `/${locale}/`;
  // Keep the in-page anchor (e.g. #skills) when switching languages.
  const [hash, setHash] = useState("");
  useEffect(() => {
    const update = () => setHash(window.location.hash);
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  const shell = tone === "ink" ? "border-white/20" : "border-border-strong";
  const active = tone === "ink" ? "bg-white/15 text-white" : "bg-foreground text-background";
  const idle = tone === "ink" ? "text-ink-muted hover:text-white" : "text-foreground-secondary hover:text-foreground";

  return (
    <div className={`inline-flex items-center rounded-[3px] border p-0.5 ${shell}`} role="group" aria-label={label}>
      {options.map((option) =>
        option.locale === locale ? (
          <span
            key={option.locale}
            lang={option.hrefLang}
            aria-current="true"
            className={`inline-flex min-h-10 min-w-10 items-center justify-center rounded-[2px] px-2.5 text-xs font-semibold ${active}`}
          >
            {option.label}
          </span>
        ) : (
          <Link
            key={option.locale}
            href={`${switchLocalePath(pathname, option.locale)}${hash}`}
            hrefLang={option.hrefLang}
            lang={option.hrefLang}
            onClick={onNavigate}
            aria-label={option.name}
            className={`inline-flex min-h-10 min-w-10 items-center justify-center rounded-[2px] px-2.5 text-xs font-medium transition-site ${idle}`}
          >
            {option.label}
          </Link>
        ),
      )}
    </div>
  );
}
