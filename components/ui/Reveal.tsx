"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger in ms */
  delay?: number;
  /** Keep the container visible and light up its [data-step] children in order. */
  steps?: boolean;
};

/**
 * Lightweight scroll reveal without an animation library.
 * Server HTML is fully visible. After hydration, only elements that are still
 * below the fold are hidden and then faded in once they enter the viewport,
 * so nothing above the fold flashes and nothing stays invisible if JS fails.
 */
export function Reveal({ children, className, delay = 0, steps = false }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * (steps ? 0.75 : 0.92)) return;

    el.classList.add("reveal-pending");
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        el.style.transitionDelay = delay ? `${delay}ms` : "";
        el.classList.add("reveal-shown");
        el.classList.remove("reveal-pending");
        observer.disconnect();
      },
      { rootMargin: steps ? "0px 0px -18% 0px" : "0px 0px -6% 0px", threshold: 0.01 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, steps]);

  return (
    <div ref={ref} className={[steps ? "reveal-steps" : "", className ?? ""].join(" ").trim() || undefined}>
      {children}
    </div>
  );
}
