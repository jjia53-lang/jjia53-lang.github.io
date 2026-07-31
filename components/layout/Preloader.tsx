"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const STORAGE_KEY = "aj-preloader-seen";

type PreloaderProps = {
  displayName: string;
};

export function Preloader({ displayName }: PreloaderProps) {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const hold = reduce ? 280 : 720;
    const exit = reduce ? 180 : 220;
    let t1 = 0;
    let t2 = 0;

    const frame = window.requestAnimationFrame(() => {
      try {
        if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
      } catch {
        /* private mode */
      }

      setVisible(true);
      t1 = window.setTimeout(() => setExiting(true), hold);
      t2 = window.setTimeout(() => {
        setVisible(false);
        try {
          sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          /* ignore */
        }
      }, hold + exit);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [reduce]);

  if (!visible) return null;

  return (
    <div
      className={[
        "fixed inset-0 z-[90] flex items-center justify-center bg-hero-bg text-hero-text",
        exiting ? "pointer-events-none opacity-0" : "opacity-100",
      ].join(" ")}
      style={{
        transition: reduce
          ? "opacity 180ms linear"
          : "opacity 220ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      aria-hidden="true"
    >
      <div className="relative overflow-hidden px-8 py-6 text-center">
        {!reduce ? (
          <span
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-hero-cyan/80"
            style={{ animation: "scan-line 700ms cubic-bezier(0.22, 1, 0.36, 1) both" }}
          />
        ) : null}
        <p className="font-mono text-xs tracking-[0.28em] text-hero-cobalt">AJ</p>
        <p className="mt-3 text-lg font-semibold tracking-tight sm:text-xl">{displayName}</p>
      </div>
    </div>
  );
}
