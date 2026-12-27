import type { MetadataRoute } from "next";
import { locales } from "@/content";
import { languageAlternates } from "@/lib/seo";
import { absolute, href, pageKeys } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return pageKeys.flatMap((page) => locales.map((l) => ({ url: absolute(href(l, page)), alternates: { languages: languageAlternates(page) } })));
}
