import type { ServiceKey } from "./types";
/**
 * Facts about PlusAxis. This is the only place they live.
 * Leave a value empty and the item disappears from the site. Never fill it with a guess.
 */
export interface Company {
  name: string;
  /** Production address without a trailing slash, e.g. "https://example.com". SITE_URL overrides it. */
  siteUrl: string;
  email: string;
  phone: string;
  /** Digits only, with country code, for wa.me links. */
  whatsapp: string;
  location: { en: string; ar: string };
  social: { label: string; url: string }[];
  /** Year the company started, e.g. "2021". */
  founded: string;
  /** Services shown on the site. Remove or add a key and its page, links, form option and sitemap entry follow. */
  services: ServiceKey[];
  /** Fields the company has really worked in. While empty, the section is not shown. */
  industries: { name: { en: string; ar: string }; text: { en: string; ar: string } }[];
  /** People who agreed to appear. While empty, the section is not shown. */
  team: { name: { en: string; ar: string }; role: { en: string; ar: string } }[];
}

export const company: Company = {
  name: "PlusAxis",
  siteUrl: "",
  email: "",
  phone: "",
  whatsapp: "",
  location: { en: "", ar: "" },
  social: [],
  founded: "",
  // Written and ready, waiting for confirmation that PlusAxis offers them: "custom", "store", "support".
  services: ["web", "mobile", "integration", "design"],
  industries: [],
  team: [],
};
