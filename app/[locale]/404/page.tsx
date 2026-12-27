import type { Metadata } from "next";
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
  const locale = (await params).locale as Locale;
  const n = content[locale].notFound;
  return (
    <Shell locale={locale} page={null}>
      <section className="dark lost"><div className="wrap">
        <div><h1>{n.title}</h1><p className="lead">{n.text}</p><a className="btn" href={href(locale, "home")}>{n.back}</a></div>
        <svg viewBox="0 0 480 460" aria-hidden="true">
          <g className="lost-layers">{[340, 230, 120].map((y, i) => <g key={y} className={i === 1 ? "gone" : i === 0 ? "base" : "lid"}>{i !== 1 && <path className="lost-edge" d={`M30 ${y}v16l210 90 210-90v-16`} />}<path d={`M240 ${y - 90}l210 90-210 90L30 ${y}z`} /></g>)}</g>
          <path className="lost-axis" d="M240 40V120M240 210V340" />
        </svg>
      </div></section>
    </Shell>
  );
}
