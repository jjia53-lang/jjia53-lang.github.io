"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

type AnimatedCounterProps = {
  value: string;
  className?: string;
};

/** Animates leading integers once in view; full string stays readable without JS. */
export function AnimatedCounter({ value, className = "" }: AnimatedCounterProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  // Only animate values that begin with a number. Product names such as
  // "S/4HANA" must remain stable instead of animating the embedded digit.
  const match = useMemo(() => value.match(/^(\s*)(\d+)(.*)$/), [value]);
  const target = match ? Number(match[2]) : null;
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (reduce || target === null || !ref.current) return;

    const el = ref.current;
    let raf = 0;
    let started = false;

    const run = () => {
      if (started) return;
      started = true;
      const duration = 900;
      const start = performance.now();

      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(target * eased);
        setDisplay(`${match?.[1] ?? ""}${current}${match?.[3] ?? ""}`);
        if (t < 1) raf = requestAnimationFrame(tick);
        else setDisplay(value);
      };

      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [match, reduce, target, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
