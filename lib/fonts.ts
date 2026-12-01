import { Manrope } from "next/font/google";

/**
 * Latin text uses Manrope; Chinese falls through to the platform's CJK
 * fonts (PingFang SC / Hiragino / Microsoft YaHei / Noto Sans SC), which are
 * already installed on readers' devices — no multi-megabyte CJK web font.
 */
export const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
  fallback: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
});

export const fontFamilySans = [
  "var(--font-manrope)",
  "-apple-system",
  "BlinkMacSystemFont",
  '"Segoe UI"',
  '"PingFang SC"',
  '"Hiragino Sans GB"',
  '"Microsoft YaHei"',
  '"Noto Sans SC"',
  '"Noto Sans CJK SC"',
  '"Helvetica Neue"',
  "Arial",
  "sans-serif",
].join(", ");

export const fontFamilyMono = [
  "ui-monospace",
  "SFMono-Regular",
  "Menlo",
  "Monaco",
  "Consolas",
  '"Liberation Mono"',
  "monospace",
].join(", ");
