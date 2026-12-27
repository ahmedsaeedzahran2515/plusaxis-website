import type { Metadata } from "next";
import { content, defaultLocale, locales, type Locale, type PageKey } from "@/content";
import { company } from "@/content/company";
import { absolute, href, isIndexable, siteUrl } from "./site";

const ogLocale: Record<Locale, string> = { en: "en_US", ar: "ar_AR" };

export function languageAlternates(page: PageKey): Record<string, string> {
  const map: Record<string, string> = Object.fromEntries(locales.map((l) => [l, absolute(href(l, page))]));
  map["x-default"] = absolute(href(defaultLocale, page));
  return map;
}

export function pageMetadata(locale: Locale, page: PageKey): Metadata {
  const { title, description } = content[locale].meta[page];
  const url = absolute(href(locale, page));
  const image = { url: absolute(`/og/${locale}/${page}.png`), width: 1200, height: 630, alt: title };
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: company.name,
    alternates: { canonical: url, languages: languageAlternates(page) },
    robots: isIndexable
      ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
      : { index: false, follow: false },
    openGraph: {
      type: "website", siteName: company.name, title, description, url, images: [image],
      locale: ogLocale[locale], alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    icons: { icon: [{ url: "/favicon.ico", sizes: "32x32" }, { url: "/icon.svg", type: "image/svg+xml" }], apple: "/apple-touch-icon.png" },
    manifest: "/manifest.webmanifest",
    formatDetection: { telephone: false },
  };
}

type Node = Record<string, unknown>;
const orgId = absolute("/#organization");
const siteId = absolute("/#website");

/** Structured data holds only what the site itself states. Empty company facts are left out. */
export function pageJsonLd(locale: Locale, page: PageKey): Node {
  const t = content[locale];
  const url = absolute(href(locale, page));
  const org: Node = {
    "@type": "Organization", "@id": orgId, name: company.name, url: absolute("/"),
    logo: { "@type": "ImageObject", url: absolute("/icon-512.png"), width: 512, height: 512 },
    description: t.meta.home.description,
    knowsLanguage: [...locales],
  };
  if (company.email) org.email = company.email;
  if (company.phone) org.telephone = company.phone;
  if (company.location[locale]) org.address = company.location[locale];
  if (company.social.length) org.sameAs = company.social.map((s) => s.url);

  const trail: PageKey[] = page === "home" ? [] : page in t.services ? ["home", "services", page] : ["home", page];
  const pageType = page === "about" ? "AboutPage" : page === "start" ? "ContactPage" : "WebPage";
  const graph: Node[] = [
    org,
    { "@type": "WebSite", "@id": siteId, name: company.name, url: absolute("/"), publisher: { "@id": orgId }, inLanguage: [...locales] },
    {
      "@type": pageType, "@id": `${url}#page`, url, name: t.meta[page].title, description: t.meta[page].description,
      inLanguage: locale, isPartOf: { "@id": siteId }, about: { "@id": orgId },
      primaryImageOfPage: { "@type": "ImageObject", url: absolute(`/og/${locale}/${page}.png`) },
      ...(trail.length ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
    },
  ];
  if (trail.length)
    graph.push({
      "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
      itemListElement: trail.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: pageName(locale, p), item: absolute(href(locale, p)) })),
    });
  if (page in t.services) {
    const s = t.services[page as keyof typeof t.services];
    graph.push(
      {
        "@type": "Service", "@id": `${url}#service`, name: s.name, serviceType: s.name, description: s.lead, url, provider: { "@id": orgId },
        hasOfferCatalog: { "@type": "OfferCatalog", name: s.getTitle, itemListElement: s.get.map((g) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: g.name, description: g.text } })) },
      },
      { "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: locale, mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    );
  }
  if (page === "services")
    graph.push({ "@type": "ItemList", name: t.common.links.services, itemListElement: (["web", "mobile", "integration", "design"] as const).map((k, i) => ({ "@type": "ListItem", position: i + 1, name: t.services[k].name, url: absolute(href(locale, k)) })) });
  return { "@context": "https://schema.org", "@graph": graph };
}

export function pageName(locale: Locale, page: PageKey): string {
  const t = content[locale];
  return page in t.services ? t.services[page as keyof typeof t.services].name : t.common.links[page as keyof typeof t.common.links];
}
