import Link from "next/link";
import { defaultLocale } from "@/lib/i18n";
import { getSiteContent } from "@/lib/content";

const href = `/${defaultLocale}/`;
const displayName = getSiteContent(defaultLocale).profile.displayName;

/** Static-host friendly redirect to the default locale. */
export default function RootEntryPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4">
      <script
        dangerouslySetInnerHTML={{
          __html: `window.location.replace(${JSON.stringify(href)});`,
        }}
      />
      <p className="text-sm text-foreground-secondary">
        <Link href={href} className="underline underline-offset-4">
          {displayName}
        </Link>
      </p>
    </main>
  );
}
