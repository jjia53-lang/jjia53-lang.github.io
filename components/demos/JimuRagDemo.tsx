"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/types";
import {
  jimuRagDemoCopy,
  jimuRagDemoItems,
  type RagDemoItem,
} from "@/content/demos/jimu-rag";

type JimuRagDemoProps = {
  locale: Locale;
};

type ChatTurn =
  | { kind: "user"; text: string }
  | { kind: "typing" }
  | { kind: "assistant"; item: RagDemoItem };

export function JimuRagDemo({ locale }: JimuRagDemoProps) {
  const copy = jimuRagDemoCopy[locale];
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [busy, setBusy] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [turns]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  function ask(item: RagDemoItem) {
    if (busy) return;
    setBusy(true);
    setTurns((prev) => [
      ...prev,
      { kind: "user", text: item.question[locale] },
      { kind: "typing" },
    ]);

    timerRef.current = window.setTimeout(() => {
      setTurns((prev) => {
        const withoutTyping = prev.filter((turn) => turn.kind !== "typing");
        return [...withoutTyping, { kind: "assistant", item }];
      });
      setBusy(false);
    }, 700);
  }

  function reset() {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setBusy(false);
    setTurns([]);
  }

  return (
    <section
      id="demo"
      aria-labelledby="jimu-demo-title"
      className="scroll-mt-24 overflow-hidden border border-border bg-surface"
    >
      <header className="flex flex-col gap-3 border-b border-border bg-background-muted/50 px-5 py-5 sm:flex-row sm:items-start sm:justify-between sm:px-7">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 id="jimu-demo-title" className="text-lg font-semibold text-foreground">
              {copy.title}
            </h2>
            <span className="rounded-[3px] border border-accent/30 bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-ink">
              {copy.badge}
            </span>
          </div>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-foreground-secondary">{copy.subtitle}</p>
        </div>
        {turns.length > 0 ? (
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-10 shrink-0 items-center self-start rounded-[3px] border border-border px-3 text-sm font-medium text-foreground-secondary transition-site hover:border-foreground hover:text-foreground"
          >
            {copy.resetLabel}
          </button>
        ) : null}
      </header>

      <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)]">
        <div className="border-b border-border p-5 sm:p-6 lg:border-b-0 lg:border-r">
          <p className="text-xs font-semibold text-foreground-muted">{copy.askHint}</p>
          <ul className="mt-3 space-y-2">
            {jimuRagDemoItems.map((item) => {
              const pathLabel = item.path === "rag" ? copy.pathRag : copy.pathNl2sql;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => ask(item)}
                    className="group flex w-full flex-col items-start gap-1 rounded-[6px] border border-border bg-background px-3.5 py-3 text-left transition-site hover:border-primary hover:bg-surface disabled:cursor-wait disabled:opacity-60"
                  >
                    <span className="text-[0.6875rem] font-semibold tracking-wide text-accent-ink">{pathLabel}</span>
                    <span className="text-sm font-medium leading-snug text-foreground group-hover:text-primary">
                      {item.question[locale]}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-foreground-muted">{copy.offlineNote}</p>
        </div>

        <div className="flex max-h-[28rem] min-h-[22rem] flex-col bg-background">
          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
            {turns.length === 0 ? (
              <p className="rounded-[6px] border border-dashed border-border px-4 py-8 text-center text-sm text-foreground-muted">
                {copy.askHint}
              </p>
            ) : null}

            {turns.map((turn, index) => {
              if (turn.kind === "user") {
                return (
                  <div key={`u-${index}`} className="flex justify-end">
                    <p className="max-w-[90%] rounded-[8px] bg-deep-blue px-3.5 py-2.5 text-sm leading-relaxed text-white">
                      {turn.text}
                    </p>
                  </div>
                );
              }

              if (turn.kind === "typing") {
                return (
                  <div key={`t-${index}`} className="flex justify-start">
                    <p className="rounded-[8px] border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground-muted">
                      {copy.typingLabel}
                    </p>
                  </div>
                );
              }

              const { item } = turn;
              const pathLabel = item.path === "rag" ? copy.pathRag : copy.pathNl2sql;
              return (
                <div key={`a-${item.id}-${index}`} className="space-y-3">
                  <div className="rounded-[8px] border border-border bg-surface px-3.5 py-3">
                    <p className="text-[0.6875rem] font-semibold tracking-wide text-accent-ink">{pathLabel}</p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground">{item.answer[locale]}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground-muted">{copy.sourcesLabel}</p>
                    <ul className="mt-2 space-y-2">
                      {item.sources.map((source) => (
                        <li
                          key={source.title[locale]}
                          className="rounded-[6px] border border-border bg-background-muted/40 px-3 py-2.5"
                        >
                          <div className="flex items-baseline justify-between gap-3">
                            <p className="text-sm font-medium text-foreground">{source.title[locale]}</p>
                            <p className="shrink-0 text-xs tabular text-foreground-muted">
                              {(source.score * 100).toFixed(0)}%
                            </p>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-foreground-secondary">
                            {source.excerpt[locale]}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
