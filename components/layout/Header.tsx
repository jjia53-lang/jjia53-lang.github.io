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
  heroAtTop?: boolean;
};

export function Header({ content, heroAtTop = false }: HeaderProps) {
  const { locale, profile, navigation, assets } = content;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const resumePdf = getResumePdf(locale, assets);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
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

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      document
        .getElementById(panelId)
        ?.querySelector<HTMLElement>("a[href], button:not([disabled])")
        ?.focus();
    });

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      menuButton?.focus();
    };
  }, [open, panelId]);

  const closeMenu = () => setOpen(false);
  const overHero = heroAtTop && !scrolled && !open;

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={[
        "fixed inset-x-0 top-0 z-50 transition-site",
        overHero
          ? "border-b border-transparent bg-transparent"
          : "border-b border-border/80 bg-[color-mix(in_srgb,var(--background)_90%,transparent)] shadow-[0_10px_34px_-30px_rgba(18,42,96,0.55)] backdrop-blur-xl",
      ].join(" ")}
    >
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <Link
          href={`/${locale}/`}
          className={[
            "inline-flex min-h-11 shrink-0 items-center text-[0.95rem] font-semibold tracking-tight transition-site",
            overHero
              ? "text-hero-text hover:text-hero-cyan"
              : "text-foreground hover:text-primary",
          ].join(" ")}
          onClick={closeMenu}
        >
          {profile.displayName}
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          <Navigation
            navigation={navigation}
            itemClassName={
              overHero
                ? "text-hero-muted hover:bg-white/5 hover:text-hero-text"
                : undefined
            }
          />
          <LanguageSwitcher locale={locale} tone={overHero ? "hero" : "default"} />
          {resumePdf ? (
            <Button
              href={resumePdf}
              download
              prefetch={false}
              size="sm"
              variant="primary"
              className={
                overHero
                  ? "bg-hero-cobalt hover:bg-[#4a72ef] active:bg-[#3d63d8]"
                  : undefined
              }
            >
              {navigation.resumeLabel}
            </Button>
          ) : null}
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className={[
            "inline-flex h-11 w-11 items-center justify-center rounded-md border transition-site md:hidden",
            overHero
              ? "border-white/20 text-hero-text hover:bg-white/5"
              : "border-border text-foreground hover:bg-background-muted",
          ].join(" ")}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? navigation.closeMenuLabel : navigation.openMenuLabel}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">
            {open ? navigation.closeMenuLabel : navigation.openMenuLabel}
          </span>
          <MenuIcon open={open} />
        </button>
      </div>

      {open ? (
        <div
          id={panelId}
          className="border-t border-border bg-background fade-in md:hidden"
        >
          <div className="container-site flex flex-col gap-4 py-4">
            <Navigation
              navigation={navigation}
              onNavigate={closeMenu}
              itemClassName="w-full justify-start"
            />
            <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
              <LanguageSwitcher locale={locale} onNavigate={closeMenu} />
              {resumePdf ? (
                <Button
                  href={resumePdf}
                  download
                  prefetch={false}
                  size="sm"
                  onClick={closeMenu}
                >
                  {navigation.resumeLabel}
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="transition-site"
    >
      {open ? (
        <path
          d="M4 4L14 14M14 4L4 14"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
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
