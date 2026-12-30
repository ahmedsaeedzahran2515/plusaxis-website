import type { Metadata } from "next";
import { content, defaultLocale, locales, type Locale } from "@/content";
import { company } from "@/content/company";
import type { Faq } from "@/content/types";
import { trail, type PageInfo } from "./pages";
import { projects } from "./projects";
import { articles } from "./articles";
import { absolute, isIndexable, postHref, serviceHref, serviceKeys, siteUrl, workHref } from "./site";

/** Proves to Google Search Console that this site is ours. Public by design; removing it cancels the verification. */
export const verification = { google: "xXuLXfRvHjZaYyEV-ZusWiVFXDrZVNIRee9N0ixPs_4" };

const ogLocale: Record<Locale, string> = { en: "en_US", ar: "ar_AR" };

export function languageAlternates(path: string): Record<string, string> {
  const map: Record<string, string> = Object.fromEntries(locales.map((l) => [l, absolute(`/${l}${path}`)]));
  map["x-default"] = absolute(`/${defaultLocale}${path}`);
  return map;
}

export function pageMetadata(locale: Locale, page: PageInfo): Metadata {
  const { title, description } = page, url = absolute(`/${locale}${page.path}`);
  const image = { url: absolute(`/og/${locale}/${page.id}.png`), width: 1200, height: 630, alt: page.h1 };
  const shared = { siteName: company.name, title, description, url, images: [image], locale: ogLocale[locale], alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]) };
  return {
    metadataBase: new URL(siteUrl), title, description, applicationName: company.name, verification,
    alternates: { canonical: url, languages: languageAlternates(page.path), ...(page.kind === "article" || page.id === "blog" ? { types: { "application/rss+xml": [{ url: absolute(`/${locale}/feed.xml`), title: content[locale].blogPage.feed }] } } : {}) },
    robots: isIndexable
      ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
      : { index: false, follow: false },
    openGraph: page.kind === "article" ? { ...shared, type: "article", publishedTime: page.article.date } : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    icons: { icon: [{ url: "/favicon.ico", sizes: "32x32" }, { url: "/icon.svg", type: "image/svg+xml" }], apple: "/apple-touch-icon.png" },
    manifest: "/manifest.webmanifest",
    formatDetection: { telephone: false },
  };
}

type Node = Record<string, unknown>;
const orgId = absolute("/#organization"), siteId = absolute("/#website");
const faq = (url: string, locale: Locale, items: Faq[]): Node => ({ "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: locale, mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
const list = (name: string, items: [string, string][]): Node => ({ "@type": "ItemList", name, itemListElement: items.map(([n, path], i) => ({ "@type": "ListItem", position: i + 1, name: n, url: absolute(path) })) });

/** Structured data holds only what the site itself states. Empty company facts are left out. */
export function pageJsonLd(locale: Locale, page: PageInfo): Node {
  const t = content[locale], url = absolute(`/${locale}${page.path}`), image = absolute(`/og/${locale}/${page.id}.png`);
  const org: Node = {
    "@type": "Organization", "@id": orgId, name: company.name, url: absolute("/"),
    logo: { "@type": "ImageObject", url: absolute("/icon-512.png"), width: 512, height: 512 },
    description: t.meta.home.description, knowsLanguage: [...locales],
    ...(company.email && { email: company.email }), ...(company.phone && { telephone: company.phone }), ...(company.founded && { foundingDate: company.founded }),
    ...(company.location[locale] && { address: company.location[locale] }), ...(company.social.length > 0 && { sameAs: company.social.map((s) => s.url) }),
  };
  const above = trail(locale, page);
  const type = page.kind === "static" ? ({ about: "AboutPage", contact: "ContactPage", work: "CollectionPage", blog: "CollectionPage", services: "CollectionPage" } as Record<string, string>)[page.key] ?? "WebPage" : "WebPage";
  const graph: Node[] = [
    org,
    { "@type": "WebSite", "@id": siteId, name: company.name, url: absolute("/"), publisher: { "@id": orgId }, inLanguage: [...locales] },
    { "@type": type, "@id": `${url}#page`, url, name: page.title, description: page.description, inLanguage: locale, isPartOf: { "@id": siteId }, about: { "@id": orgId },
      primaryImageOfPage: { "@type": "ImageObject", url: image }, ...(above.length ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}) },
  ];
  if (above.length)
    graph.push({ "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [...above, page].map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, item: absolute(`/${locale}${p.path}`) })) });
  if (page.kind === "service") {
    const s = t.services[page.key];
    graph.push(
      { "@type": "Service", "@id": `${url}#service`, name: s.name, serviceType: s.name, description: s.lead, url, provider: { "@id": orgId },
        hasOfferCatalog: { "@type": "OfferCatalog", name: t.servicePage.includes, itemListElement: s.includes.map((g) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: g.name, description: g.text } })) } },
      faq(url, locale, s.faq));
  }
  if (page.kind === "article")
    graph.push({ "@type": "Article", "@id": `${url}#article`, headline: page.article.title, description: page.description, datePublished: page.article.date, dateModified: page.article.date, inLanguage: locale, image,
      mainEntityOfPage: { "@id": `${url}#page` }, author: { "@id": orgId }, publisher: { "@id": orgId } });
  if (page.kind === "project")
    graph.push({ "@type": "CreativeWork", "@id": `${url}#work`, name: page.name, description: page.description, inLanguage: locale, image, creator: { "@id": orgId }, ...(page.project.kind === "concept" ? { genre: t.common.concept } : {}) });
  if (page.kind === "static") {
    if (page.key === "home") graph.push(faq(url, locale, t.home.faq));
    if (page.key === "services") graph.push(list(page.name, serviceKeys.map((k) => [t.services[k].name, serviceHref(locale, k)])));
    if (page.key === "work") graph.push(list(page.name, projects.map((p) => [p.title[locale], workHref(locale, p.slug)])));
    if (page.key === "blog") graph.push(list(page.name, articles[locale].map((a) => [a.title, postHref(locale, a.slug)])));
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
