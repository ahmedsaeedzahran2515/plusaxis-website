import { content, locales, type Locale } from "@/content";
import { articles } from "@/lib/articles";
import { absolute, href, postHref } from "@/lib/site";
export const dynamic = "force-static";
export const generateStaticParams = () => locales.map((locale) => ({ locale }));
const x = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export async function GET(_: Request, { params }: { params: Promise<{ locale: string }> }) {
  const l = (await params).locale as Locale, b = content[l].blogPage;
  const items = articles[l].map((a) => `<item><title>${x(a.title)}</title><link>${absolute(postHref(l, a.slug))}</link><guid>${absolute(postHref(l, a.slug))}</guid><pubDate>${new Date(a.date).toUTCString()}</pubDate><description>${x(a.description)}</description></item>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${x(b.feed)}</title><link>${absolute(href(l, "blog"))}</link><description>${x(b.lead)}</description><language>${l}</language>${items}</channel></rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
