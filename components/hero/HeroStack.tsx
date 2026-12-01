"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { FocusLayer } from "@/types/content";

type HeroStackProps = {
  title: string;
  layers: FocusLayer[];
};

const CX = 200;
const W = 150; // half width of a plane
const H = 75; // half height (2:1 isometric)
const GAP = 150;
const TOP = 95;

function rhombus(cy: number) {
  return `${CX},${cy - H} ${CX + W},${cy} ${CX},${cy + H} ${CX - W},${cy}`;
}

function side(cy: number) {
  const t = 9;
  return `${CX - W},${cy} ${CX},${cy + H} ${CX + W},${cy} ${CX + W},${cy + t} ${CX},${cy + H + t} ${CX - W},${cy + t}`;
}

/** Points where requirements travel down between layers. */
const PORTS = [-62, 0, 62];

/**
 * Isometric "requirements → systems → data" stack.
 * Assembles once on load, then a slow signal travels between the layers.
 * Pointer parallax on fine pointers; everything is static with reduced motion.
 */
export function HeroStack({ title, layers }: HeroStackProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current?.closest("section");
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    let raf = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        setTilt({
          x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
        });
      });
    };
    const onLeave = () => setTilt({ x: 0, y: 0 });
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const planes = layers.slice(0, 3).map((layer, index) => ({ ...layer, cy: TOP + index * GAP, index }));
  const shift = (depth: number): CSSProperties => ({
    transform: `translate(${tilt.x * depth}px, ${tilt.y * depth * 0.6}px)`,
  });

  return (
    <div ref={ref} className="relative">
      <svg
        viewBox="0 0 560 470"
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label={`${title}: ${planes.map((p) => `${p.label} (${p.items.join(", ")})`).join("; ")}`}
      >
        <defs>
          <pattern id="stack-grid" width="18" height="9" patternUnits="userSpaceOnUse" patternTransform={`translate(${CX} 0)`}>
            <path d="M0 4.5 L9 0 M9 9 L18 4.5 M0 4.5 L9 9 M9 0 L18 4.5" stroke="rgba(143,176,255,0.14)" strokeWidth="0.6" fill="none" />
          </pattern>
          <linearGradient id="stack-pulse" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5ed3c8" stopOpacity="0" />
            <stop offset="1" stopColor="#5ed3c8" />
          </linearGradient>
        </defs>

        {/* Bottom-up so upper planes overlap the connectors behind them. */}
        {[...planes].reverse().map((plane) => {
          const depth = 4 + (2 - plane.index) * 5;
          const above = planes[plane.index - 1];
          const delay = plane.index * 160;
          return (
            <g key={plane.id}>
              {above ? (
                <g>
                  {PORTS.map((dx, i) => (
                    <g key={dx}>
                      <line
                        x1={CX + dx}
                        y1={above.cy + 10}
                        x2={CX + dx}
                        y2={plane.cy + 10}
                        stroke="rgba(94,211,200,0.35)"
                        strokeWidth="1"
                        className="stack-connector"
                        style={{ "--d": 700 + plane.index * 140 + i * 60 } as CSSProperties}
                      />
                      <line
                        x1={CX + dx}
                        y1={above.cy + 10}
                        x2={CX + dx}
                        y2={plane.cy + 10}
                        stroke="#5ed3c8"
                        strokeWidth="2"
                        strokeLinecap="round"
                        className="stack-pulse"
                        style={{ "--d": 1500 + plane.index * 400 + i * 700 } as CSSProperties}
                      />
                    </g>
                  ))}
                </g>
              ) : null}

              <g className="stack-parallax" style={shift(depth)}>
                <g className="stack-plane" style={{ "--d": delay } as CSSProperties}>
                  <g className="stack-float" style={{ "--d": plane.index * 900 } as CSSProperties}>
                    <polygon points={side(plane.cy)} fill="#0c1f3c" />
                    <polygon
                      points={rhombus(plane.cy)}
                      fill={plane.index === 0 ? "rgba(31,79,214,0.38)" : "rgba(16,38,74,0.88)"}
                      stroke={plane.index === 0 ? "#8fb0ff" : "rgba(143,176,255,0.45)"}
                      strokeWidth="1"
                    />
                    <polygon points={rhombus(plane.cy)} fill="url(#stack-grid)" />
                    {PORTS.map((dx, i) => (
                      <circle
                        key={dx}
                        cx={CX + dx}
                        cy={plane.cy + 10}
                        r="3.2"
                        fill="#5ed3c8"
                        className="stack-node"
                        style={{ "--d": plane.index * 500 + i * 300 } as CSSProperties}
                      />
                    ))}
                  </g>
                </g>
              </g>
            </g>
          );
        })}

        {/* Labels stay flat and readable, aligned to each plane's right corner. */}
        {planes.map((plane) => (
          <g key={`label-${plane.id}`} className="stack-label" style={{ "--d": 900 + plane.index * 160 } as CSSProperties}>
            <line x1={CX + W + 6} y1={plane.cy} x2={CX + W + 30} y2={plane.cy} stroke="rgba(238,243,250,0.35)" />
            <text x={CX + W + 38} y={plane.cy - 8} fill="#5ed3c8" fontSize="16" fontWeight="600">
              {plane.label}
            </text>
            {plane.items.slice(0, 3).map((item, i) => (
              <text key={item} x={CX + W + 38} y={plane.cy + 14 + i * 18} fill="#a9b6c9" fontSize="13">
                {item}
              </text>
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}
