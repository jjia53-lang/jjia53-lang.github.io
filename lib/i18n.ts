import type { Locale } from "@/types";

export const locales: Locale[] = ["cn", "en"];
export const defaultLocale: Locale = "cn";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

/** Map a pathname like `/cn/projects/` to the peer locale path `/en/projects/`. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) {
    return `/${target}/`;
  }

  if (isLocale(segments[0])) {
    segments[0] = target;
  } else {
    segments.unshift(target);
  }

  return `/${segments.join("/")}/`;
}
