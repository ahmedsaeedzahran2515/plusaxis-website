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
}

export const company: Company = {
  name: "PlusAxis",
  siteUrl: "",
  email: "",
  phone: "",
  whatsapp: "",
  location: { en: "", ar: "" },
  social: [],
};
