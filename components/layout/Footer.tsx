import Link from "next/link";
import type { SiteContent } from "@/types/content";

type FooterProps = {
  content: SiteContent;
};

export function Footer({ content }: FooterProps) {
  const { profile, navigation } = content;
  return (
    <footer className="on-ink border-t border-ink-line bg-ink text-ink-muted">
      <div className="container-site flex flex-col gap-6 py-10 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-sm space-y-1.5">
          <p className="text-sm font-semibold text-ink-text">{profile.fullName}</p>
          <p className="text-sm leading-relaxed">{navigation.footerTagline}</p>
          <p className="pt-2 text-sm">
            <a href={`mailto:${profile.contact.email}`} className="inline-flex min-h-11 items-center hover:text-white">
              {profile.contact.email}
            </a>
          </p>
        </div>
        <nav aria-label={navigation.footerAriaLabel}>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {navigation.items.map((item) => (
              <li key={item.id}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-sm transition-site hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm transition-site hover:text-white"
              >
                LinkedIn ↗
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="container-site border-t border-ink-line py-5 text-xs">
        © {new Date().getFullYear()} {profile.fullName}
      </div>
    </footer>
  );
}
