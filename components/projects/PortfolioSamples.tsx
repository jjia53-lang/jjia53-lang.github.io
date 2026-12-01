import Image from "next/image";
import type { Locale } from "@/types";
import type { ProjectsPageContent } from "@/types/content";
import { getPublishedPortfolio } from "@/content/portfolio";
import { hasAsset } from "@/lib/content";

type PortfolioSamplesProps = {
  locale: Locale;
  page: ProjectsPageContent;
};

/**
 * Renders published work samples from content/portfolio.ts.
 * Returns nothing while the list is empty, so no placeholder is shown.
 */
export function PortfolioSamples({ locale, page }: PortfolioSamplesProps) {
  const items = getPublishedPortfolio();
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="portfolio-title" className="border-t border-border pt-10">
      <h2 id="portfolio-title" className="text-2xl font-semibold tracking-tight text-foreground">
        {page.portfolioTitle}
      </h2>
      <p className="mt-2 text-foreground-secondary">{page.portfolioDescription}</p>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const external = item.href.startsWith("http");
          return (
            <li key={item.id}>
              <a
                href={item.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group block h-full border border-border bg-surface transition-site hover:border-foreground"
              >
                {hasAsset(item.image) ? (
                  <div className="relative aspect-[16/10] border-b border-border bg-background-muted">
                    <Image src={item.image} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                  </div>
                ) : null}
                <div className="p-5">
                  <p className="text-xs font-semibold text-foreground-muted">{item.format}</p>
                  <h3 className="mt-1 font-semibold text-foreground group-hover:text-primary">
                    {item.title[locale]}
                    {external ? <span aria-hidden="true"> ↗</span> : null}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">{item.summary[locale]}</p>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
