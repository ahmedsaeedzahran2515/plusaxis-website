import { company } from "../content/company.ts";
import type { Locale, ServiceKey, StaticKey } from "../content/types.ts";

export const paths: Record<StaticKey, string> = { home: "", services: "/services", work: "/work", plan: "/plan", blog: "/blog", about: "/about", contact: "/contact", privacy: "/privacy", terms: "/terms" };
export const serviceSlugs: Record<ServiceKey, string> = { web: "web-platforms", mobile: "mobile-apps", custom: "custom-systems", store: "online-stores", integration: "systems-integration", design: "interface-design", support: "support-maintenance" };
export const serviceKeys = company.services;

export const href = (locale: Locale, page: StaticKey) => `/${locale}${paths[page]}`;
export const serviceHref = (locale: Locale, key: ServiceKey) => `/${locale}/services/${serviceSlugs[key]}`;
export const workHref = (locale: Locale, slug: string) => `/${locale}/work/${slug}`;
export const postHref = (locale: Locale, slug: string) => `/${locale}/blog/${slug}`;

const configured = (process.env.SITE_URL || company.siteUrl).replace(/\/$/, "");
/** Without a real address the site must not be indexed: canonical links would point nowhere. */
export const isIndexable = configured !== "";
export const siteUrl = configured || "http://localhost:8788";
export const absolute = (path: string) => `${siteUrl}${path}`;

/** Ways to reach the company that really exist. Everything that shows contact details reads this list. */
export const contacts = (labels: { whatsapp: string }): { kind: "email" | "phone" | "whatsapp"; label: string; url: string }[] => [
  ...(company.whatsapp ? [{ kind: "whatsapp" as const, label: labels.whatsapp, url: `https://wa.me/${company.whatsapp}` }] : []),
  ...(company.phone ? [{ kind: "phone" as const, label: company.phone, url: `tel:${company.phone.replace(/[^+\d]/g, "")}` }] : []),
  ...(company.email ? [{ kind: "email" as const, label: company.email, url: `mailto:${company.email}` }] : []),
];
