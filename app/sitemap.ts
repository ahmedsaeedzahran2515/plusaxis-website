import type { MetadataRoute } from "next";
import { locales } from "@/content";
import { allPages } from "@/lib/pages";
import { languageAlternates } from "@/lib/seo";
import { absolute } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((l) => allPages(l).map((p) => ({ url: absolute(`/${l}${p.path}`), alternates: { languages: languageAlternates(p.path) }, ...(p.kind === "article" ? { lastModified: p.article.date } : {}) })));
}
