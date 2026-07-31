"use client";

import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ProjectItem } from "@/types/content";
import { hasAsset } from "@/lib/content";
import { Tag } from "@/components/ui/Tag";

type ProjectCoverCardProps = {
  item: ProjectItem;
  viewLabel: string;
  featured?: boolean;
};

export function ProjectCoverCard({
  item,
  viewLabel,
  featured = false,
}: ProjectCoverCardProps) {
  const href = item.href ?? undefined;
  const useImage = item.coverTreatment !== "diagram" && hasAsset(item.coverImage);
  const classes = [
    "group block overflow-hidden border border-border bg-surface transition-[border-color,transform,box-shadow] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
    "hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_24px_54px_-38px_rgba(18,42,96,0.62)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:hover:translate-y-0",
  ].join(" ");

  const cover = (
    <div
      className={[
        "relative overflow-hidden border-b border-border bg-background-muted",
        featured ? "aspect-[21/9] sm:aspect-[2.4/1]" : "aspect-[16/10]",
      ].join(" ")}
    >
      {useImage ? (
        <Image
          src={item.coverImage!}
          alt={item.coverAlt ?? item.title}
          fill
          sizes={
            featured
              ? "(max-width: 768px) 100vw, 1200px"
              : "(max-width: 768px) 100vw, 560px"
          }
          className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.035] [@media(hover:none)]:group-hover:scale-100"
        />
      ) : (
        <ProcessDiagramCover title={item.title} />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
      {(item.status ?? item.meta) ? (
        <span className="absolute left-4 top-4 border border-white/15 bg-[#080a0f]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white shadow-[0_8px_24px_-14px_rgba(0,0,0,0.9)] backdrop-blur-md">
          {item.status ?? item.meta}
        </span>
      ) : null}
    </div>
  );

  const body = (
    <>
      {href && useImage ? (
        <ViewTransition name={`project-cover-${item.slug}`} share="project-morph">
          {cover}
        </ViewTransition>
      ) : (
        cover
      )}

      <div className={featured ? "space-y-3 p-5 sm:p-7" : "space-y-3 p-5"}>
        <h3
          className={[
            "font-semibold tracking-tight text-foreground transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:translate-x-1.5 [@media(hover:none)]:group-hover:translate-x-0",
            featured ? "text-xl sm:text-2xl" : "text-lg",
          ].join(" ")}
        >
          {item.title}
        </h3>
        <p className="text-sm leading-relaxed text-foreground-secondary">{item.description}</p>
        {item.tags && item.tags.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {item.tags.slice(0, featured ? 4 : 3).map((tag) => (
              <li key={tag}>
                <Tag tone="accent">{tag}</Tag>
              </li>
            ))}
          </ul>
        ) : null}
        {href ? (
          <p className="pt-1 text-sm font-medium text-primary">
            {viewLabel}
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-1"
            >
              {" "}→
            </span>
          </p>
        ) : null}
      </div>
    </>
  );

  if (href) {
    return (
      <Link href={href} transitionTypes={["nav-forward"]} className={classes}>
        {body}
      </Link>
    );
  }

  return <article className={classes}>{body}</article>;
}

function ProcessDiagramCover({ title }: { title: string }) {
  const steps = ["Procure", "Produce", "Sell", "Finance"];
  return (
    <div className="absolute inset-0 flex flex-col justify-between bg-[linear-gradient(145deg,#122a60_0%,#1a2744_45%,#080a0f_100%)] p-5 text-hero-text">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-hero-cyan/80">
        E2E Flow
      </p>
      <div className="grid grid-cols-4 gap-2">
        {steps.map((step, index) => (
          <div key={step} className="space-y-2">
            <div className="h-10 border border-white/15 bg-white/5" />
            <p className="font-mono text-[9px] tracking-[0.12em] text-hero-muted">
              {String(index + 1).padStart(2, "0")} {step}
            </p>
          </div>
        ))}
      </div>
      <p className="line-clamp-2 text-xs text-hero-muted">{title}</p>
    </div>
  );
}
