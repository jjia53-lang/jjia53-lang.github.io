"use client";

import { useEffect, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import { prefersReducedMotion, isFinePointer } from "@/lib/motion";

type HeroSystemsCoreProps = {
  label: string;
  nodeLabels: string[];
};

const HeroSystemsCoreCanvas = dynamic(
  () =>
    import("@/components/hero/HeroSystemsCoreCanvas").then(
      (mod) => mod.HeroSystemsCoreCanvas,
    ),
  {
    ssr: false,
    loading: () => <HeroSystemsCoreFallback />,
  },
);

export function HeroSystemsCore({ label, nodeLabels }: HeroSystemsCoreProps) {
  const [mode, setMode] = useState<"loading" | "webgl" | "fallback">("loading");
  const [enablePointer, setEnablePointer] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (prefersReducedMotion()) {
        setMode("fallback");
        return;
      }

      setEnablePointer(isFinePointer());

      try {
        const canvas = document.createElement("canvas");
        const gl =
          canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
        setMode(gl ? "webgl" : "fallback");
      } catch {
        setMode("fallback");
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className="relative aspect-square w-full max-w-[420px] lg:max-w-none"
      role="img"
      aria-label={`${label}：${nodeLabels.join("、")}`}
    >
      {mode === "webgl" ? (
        <HeroSystemsCoreCanvas enablePointer={enablePointer} nodeCount={nodeLabels.length} />
      ) : (
        <HeroSystemsCoreFallback />
      )}

      <ul className="hero-advantage-orbit pointer-events-none absolute inset-0" aria-hidden="true">
        {nodeLabels.map((nodeLabel, index) => {
          const angle = (index / nodeLabels.length) * 360;
          return (
            <li
              key={nodeLabel}
              className="absolute inset-0"
              style={{ transform: `rotate(${angle}deg)` }}
            >
              <span className="absolute left-1/2 top-[18%] -translate-x-1/2 -translate-y-1/2">
                <span
                  className="hero-advantage-label flex items-center gap-2 whitespace-nowrap border border-white/10 bg-[#080a0f]/78 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-hero-text/80 shadow-[0_10px_28px_-18px_rgba(0,0,0,0.95)] backdrop-blur-md sm:text-[10px]"
                  style={{ "--node-counter-angle": `${-angle}deg` } as CSSProperties}
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-hero-cyan shadow-[0_0_12px_rgba(84,214,198,0.9)]"
                    aria-hidden="true"
                  />
                  {nodeLabel}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function HeroSystemsCoreFallback() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-sm border border-white/10 bg-[radial-gradient(circle_at_50%_45%,#1a2744_0%,#080a0f_70%)]">
      <div className="absolute inset-[12%] rounded-full border border-hero-cobalt/30" />
      <div className="absolute inset-[22%] rounded-full border border-hero-cyan/25" />
      <div className="absolute inset-[34%] rounded-full border border-white/15" />
      <div className="absolute inset-[46%] rounded-full border border-hero-gold/35 bg-hero-bg/40" />
    </div>
  );
}
