import type { MetadataRoute } from "next";
import { absolute, isIndexable } from "@/lib/site";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return isIndexable ? { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: absolute("/sitemap.xml") } : { rules: { userAgent: "*", disallow: "/" } };
}
