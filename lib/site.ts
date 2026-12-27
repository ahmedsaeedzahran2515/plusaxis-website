import { company } from "@/content/company";
import type { Locale, PageKey } from "@/content";

export const paths: Record<PageKey, string> = {
  home: "",
  services: "/services",
  web: "/services/web-platforms",
  mobile: "/services/mobile-apps",
  integration: "/services/systems-integration",
  design: "/services/interface-design",
  process: "/how-we-work",
  demos: "/demonstrations",
  about: "/about",
  start: "/start",
  privacy: "/privacy",
};
export const pageKeys = Object.keys(paths) as PageKey[];
export const serviceKeys = ["web", "mobile", "integration", "design"] as const;

export const href = (locale: Locale, page: PageKey) => `/${locale}${paths[page]}`;

const configured = (process.env.SITE_URL || company.siteUrl).replace(/\/$/, "");
/** Without a real address the site must not be indexed: canonical links would point nowhere. */
export const isIndexable = configured !== "";
export const siteUrl = configured || "http://localhost:8788";
export const absolute = (path: string) => `${siteUrl}${path}`;
