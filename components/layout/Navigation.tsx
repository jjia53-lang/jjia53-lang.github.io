import Link from "next/link";
import type { NavigationContent } from "@/types/content";

type NavigationProps = {
  navigation: NavigationContent;
  className?: string;
  itemClassName?: string;
  onNavigate?: () => void;
};

export function Navigation({
  navigation,
  className = "",
  itemClassName = "",
  onNavigate,
}: NavigationProps) {
  return (
    <nav className={className} aria-label={navigation.ariaLabel}>
      <ul className="flex flex-col gap-1 md:flex-row md:items-center md:gap-1">
        {navigation.items.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              onClick={onNavigate}
              className={[
                "inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-foreground-secondary transition-site",
                "hover:bg-background-muted hover:text-foreground",
                itemClassName,
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
