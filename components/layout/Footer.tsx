import Link from "next/link";
import type { SiteContent } from "@/types/content";

type FooterProps = {
  content: SiteContent;
};

export function Footer({ content }: FooterProps) {
  const year = new Date().getFullYear();
  const { profile, navigation } = content;

  return (
    <footer className="border-t border-white/10 bg-[#0d1016] text-hero-muted">
      <div className="container-site flex flex-col gap-8 py-10 sm:py-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm space-y-2">
            <p className="text-sm font-semibold tracking-tight text-hero-text">
              {profile.displayName}
            </p>
            <p className="text-sm leading-relaxed text-hero-muted">
              {navigation.footerTagline}
            </p>
          </div>

          <nav aria-label={navigation.footerAriaLabel}>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {navigation.items.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-sm text-hero-muted transition-site hover:text-hero-text"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-1 border-t border-white/10 pt-6 text-sm text-hero-muted/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} alfredjia.com</p>
          <p>{navigation.footerRights}</p>
        </div>
      </div>
    </footer>
  );
}
