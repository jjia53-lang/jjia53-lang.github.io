import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { fontFamilyMono, fontFamilySans } from "@/lib/fonts";
import { SITE_URL } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: {
    index: false,
    follow: true,
  },
};

export default function RootEntryLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="zh-CN"
      className="h-full antialiased"
      style={
        {
          "--font-family-sans": fontFamilySans,
          "--font-family-mono": fontFamilyMono,
        } as CSSProperties
      }
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
