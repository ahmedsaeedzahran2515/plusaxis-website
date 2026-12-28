import type { Metadata } from "next";
import { Picture } from "@/components/Parts";
import { Shell } from "@/components/Shell";
import { content, type Locale } from "@/content";
import { href } from "@/lib/site";
import "@/styles/pages.css";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: content[(await params).locale as Locale].notFound.metaTitle, robots: { index: false, follow: true }, icons: { icon: "/icon.svg" } };
}
/** Cloudflare Pages serves the nearest 404.html, so each language has its own. */
export default async function Page({ params }: Props) {
  const locale = (await params).locale as Locale, t = content[locale], n = t.notFound;
  return (
    <Shell locale={locale} page={null}>
      <section className="intro dark a-intro lost"><div className="wrap"><div><p className="lost-code" aria-hidden="true">404</p><h1>{n.title}</h1><p className="lead">{n.text}</p>
        <div className="acts-row"><a className="btn" href={href(locale, "home")}>{n.back}</a>{(["services", "work", "contact"] as const).map((k) => <a key={k} className="btn ghost" href={href(locale, k)}>{t.common.links[k]}</a>)}</div></div><Picture src="/renders/lost.webp" alt="" sizes="(max-width: 960px) 92vw, 900px" height={1000} first /></div></section>
    </Shell>
  );
}
