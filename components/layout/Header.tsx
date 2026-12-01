"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import type { SiteContent } from "@/types/content";
import { getResumePdf } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Navigation } from "@/components/layout/Navigation";

type HeaderProps = {
  content: SiteContent;
  /** Homepage starts over the dark hero: transparent header with light text. */
  overInk?: boolean;
};

export function Header({ content, overInk = false }: HeaderProps) {
  const { locale, profile, navigation, assets } = content;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const resumePdf = getResumePdf(locale, assets);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const menuButton = menuButtonRef.current;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      document.getElementById(panelId)?.querySelector<HTMLElement>("a[href], button:not([disabled])")?.focus();
    });
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
      menuButton?.focus();
    };
  }, [open, panelId]);

  const closeMenu = () => setOpen(false);
  const ink = overInk && !scrolled && !open;

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={[
        "fixed inset-x-0 top-0 z-50 transition-site",
        ink
          ? "border-b border-transparent bg-transparent"
          : "border-b border-border bg-[color-mix(in_srgb,var(--background)_92%,transparent)] backdrop-blur-md",
      ].join(" ")}
    >
      <span aria-hidden="true" className="scroll-progress pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] bg-primary" />
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <Link
          href={`/${locale}/`}
          onClick={closeMenu}
          className={[
            "inline-flex min-h-11 shrink-0 items-center text-[0.95rem] font-semibold tracking-tight transition-site",
            ink ? "text-white" : "text-foreground hover:text-primary",
          ].join(" ")}
        >
          {profile.displayName}
        </Link>

        <div className="hidden items-center gap-3 lg:flex">
          <Navigation navigation={navigation} tone={ink ? "ink" : "default"} />
          <LanguageSwitcher locale={locale} label={navigation.languageLabel} tone={ink ? "ink" : "default"} />
          {resumePdf ? (
            <Button href={resumePdf} download prefetch={false} size="sm" variant={ink ? "ink-secondary" : "primary"}>
              {navigation.resumeLabel}
            </Button>
          ) : null}
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className={[
            "inline-flex h-11 w-11 items-center justify-center rounded-[3px] border transition-site lg:hidden",
            ink ? "border-white/25 text-white" : "border-border-strong text-foreground",
          ].join(" ")}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? navigation.closeMenuLabel : navigation.openMenuLabel}
          onClick={() => setOpen((value) => !value)}
        >
          <MenuIcon open={open} />
        </button>
      </div>

      {open ? (
        <div id={panelId} className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background lg:hidden">
          <div className="container-site flex flex-col gap-4 py-4">
            <Navigation navigation={navigation} layout="column" onNavigate={closeMenu} />
            <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
              <LanguageSwitcher locale={locale} label={navigation.languageLabel} onNavigate={closeMenu} />
              {resumePdf ? (
                <Button href={resumePdf} download prefetch={false} size="sm" onClick={closeMenu}>
                  {navigation.resumeLabel}
                </Button>
              ) : null}
            </div>
            <a
              href={`mailto:${profile.contact.email}`}
              className="inline-flex min-h-11 items-center break-all text-sm text-foreground-secondary"
            >
              {profile.contact.email}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      {open ? (
        <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      ) : (
        <>
          <path d="M3 5H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M3 9H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M3 13H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
