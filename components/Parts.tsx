import type { CSSProperties } from "react";
import { content, type Locale } from "@/content";
import type { Faq } from "@/content/types";
import type { Article } from "@/lib/articles";
import type { Project, Shot } from "@/lib/projects";
import { postHref, workHref } from "@/lib/site";
import { Icon } from "./Icon";

/** A product screen in a plain frame. The small file is used wherever it is sharp enough. */
export function Screen({ shot, sizes, first }: { shot: Shot; sizes: string; first?: boolean }) {
  return (
    <span className={`frame ${shot.type}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={shot.src} srcSet={shot.small ? `${shot.small} ${Math.round(shot.width / 2)}w, ${shot.src} ${shot.width}w` : undefined} sizes={shot.small ? sizes : undefined} width={shot.width} height={shot.height} alt={shot.alt} loading={first ? undefined : "lazy"} fetchPriority={first ? "high" : undefined} />
    </span>
  );
}
export const pick = (p: Project, l: Locale, type: Shot["type"], n = 0) => p.images[l].filter((s) => s.type === type)[n];
export const tint = (p: Project) => ({ "--tint": p.tint }) as CSSProperties;

export function ConceptTag({ project, locale }: { project: Project; locale: Locale }) {
  return project.kind === "concept" ? <span className="concept">{content[locale].common.concept}</span> : null;
}
export function WorkCard({ project, locale, wide, level = 3 }: { project: Project; locale: Locale; wide?: boolean; level?: 2 | 3 }) {
  const screen = pick(project, locale, "screen"), phone = pick(project, locale, "phone"), H = `h${level}` as "h2" | "h3";
  return (
    <article className={wide ? "work wide" : "work"} style={tint(project)}>
      <div className="work-art">{screen && <Screen shot={screen} sizes="(max-width: 760px) 92vw, 640px" />}{phone && <Screen shot={phone} sizes="180px" />}</div>
      <div className="work-text"><p className="work-meta"><ConceptTag project={project} locale={locale} /><span>{project.industry[locale]}</span></p>
        <H><a href={workHref(locale, project.slug)}>{project.title[locale]}</a></H><p>{project.summary[locale]}</p></div>
    </article>
  );
}
export function FaqList({ title, items }: { title: string; items: Faq[] }) {
  return (
    <section className="section faq"><div className="wrap split"><h2>{title}</h2>
      <div>{items.map((x) => <details key={x.q}><summary><h3>{x.q}</h3><Icon name="plus" /></summary><p>{x.a}</p></details>)}</div></div></section>
  );
}
export function Posts({ locale, items, level = 3 }: { locale: Locale; items: Article[]; level?: 2 | 3 }) {
  const H = `h${level}` as "h2" | "h3";
  return <ul className="posts">{items.map((a) => <li key={a.slug}><p className="muted"><time dateTime={a.date}>{day(a.date, locale)}</time></p><H><a href={postHref(locale, a.slug)}>{a.title}</a></H><p className="muted">{a.description}</p></li>)}</ul>;
}
export const day = (date: string, l: Locale) => new Intl.DateTimeFormat(l === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
/** Minutes in the right grammatical form: Arabic has separate words for one, two, a few and many. */
export const length = (n: number, l: Locale) => new Intl.NumberFormat(l === "ar" ? "ar-EG-u-nu-latn" : "en", { style: "unit", unit: "minute", unitDisplay: "long" }).format(n);
