import type { CSSProperties } from "react";
import { content, type Locale } from "@/content";
import type { Project } from "@/lib/projects";
import { projects } from "@/lib/projects";
import { href, workHref } from "@/lib/site";
import { Compare } from "./Compare";
import { Icon } from "./Icon";
import { ConceptTag, Cover, Screen, pick } from "./Parts";
import { Tabs } from "./Tabs";

const nth = (i: number) => ({ "--i": i }) as CSSProperties;
const find = (slug: string) => projects.find((p) => p.slug === slug);

/** A sentence whose words darken as it is read. */
export function Say({ text }: { text: string }) {
  const words = text.split(" ");
  return <p className="say lit" data-p="view" style={{ "--n": words.length } as CSSProperties}>{words.map((w, i) => <span key={i} style={nth(i)}>{w} </span>)}</p>;
}
/** The project gallery. On wide screens it moves sideways while the page scrolls; on phones it is swiped. */
export function Rail({ locale, title, lead }: { locale: Locale; title: string; lead: string }) {
  const c = content[locale].common;
  return (
    <section className="rail" data-p="pin" style={{ "--n": projects.length } as CSSProperties}><div className="rail-pin">
      <div className="wrap head"><h2>{title}</h2><p className="lead">{lead}</p></div>
      <div className="rail-view"><ul className="rail-in">{projects.map((p) => (
        <li key={p.slug} className="slide"><Cover project={p} locale={locale} sizes="(max-width: 960px) 84vw, 900px" /><div><p className="work-meta"><ConceptTag project={p} locale={locale} /><span>{p.industry[locale]}</span></p><h3><a href={workHref(locale, p.slug)}>{p.title[locale]}</a></h3></div></li>))}
        <li className="slide end"><a href={href(locale, "work")}>{c.allWork}<Icon name="arrow" flip /></a></li></ul></div>
    </div></section>
  );
}
/** One screen growing from notes to a finished product, next to the four stages of a project. */
export function Build({ locale }: { locale: Locale }) {
  const t = content[locale], b = t.stories.build, p = find("store-concept"), wire = p?.wire[locale], main = p && pick(p, locale, "screen"), phone = p && pick(p, locale, "phone");
  if (!p || !wire || !main || !phone) return null;
  const sizes = "(max-width: 960px) 92vw, 720px";
  return (
    <section className="build" data-p="pin" data-steps="4"><div className="build-pin"><div className="wrap">
      <div className="build-text"><h2>{b.title}</h2><p className="lead">{b.lead}</p>
        <ol>{t.about.stages.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.summary}</p></li>)}</ol><a className="link" href={`${href(locale, "about")}#process`}>{t.home.processMore}</a></div>
      <div className="build-art"><div className="build-screen"><ul className="notes">{b.notes.map((n, i) => <li key={n} style={nth(i)}>{n}</li>)}</ul>
        <div className="b-wire"><Screen shot={{ ...wire, alt: "" }} sizes={sizes} /></div><div className="b-main"><Screen shot={main} sizes={sizes} /></div></div>
        <div className="b-phone"><Screen shot={phone} sizes="200px" /></div><p className="b-live"><Icon name="check" />{b.live}</p><ConceptTag project={p} locale={locale} /></div>
    </div></div></section>
  );
}
export function Problems({ locale }: { locale: Locale }) {
  const s = content[locale].stories.problems;
  return (
    <section className="section soft"><div className="wrap"><div className="head" data-reveal><h2>{s.title}</h2><p className="lead">{s.lead}</p></div>
      <Tabs label={s.title} names={s.tabs.map((x) => x.say)}>{s.tabs.map((x) => { const p = find(x.project); return (
        <div className="case" key={x.say}>{p && <div className="case-art"><Cover project={p} locale={locale} sizes="(max-width: 960px) 92vw, 760px" plain /><ConceptTag project={p} locale={locale} /></div>}
          <div className="case-text"><div><h3>{x.title}</h3><p>{x.text}</p></div><ul className="ticks">{x.points.map((y) => <li key={y}><Icon name="check" />{y}</li>)}</ul>{p && <a className="link" href={workHref(locale, p.slug)}>{s.see}</a>}</div></div>); })}</Tabs></div></section>
  );
}
const icons = ["cart", "box", "receipt", "truck", "bell"] as const;
/** One order travelling through five systems. The line follows the scroll. */
export function Flow({ locale }: { locale: Locale }) {
  const f = content[locale].stories.flow;
  return (
    <section className="section dark flow"><div className="wrap" data-p="view"><div className="head"><h2>{f.title}</h2><p className="lead">{f.lead}</p></div>
      <ol>{f.steps.map((s, i) => <li key={s.name} style={nth(i)}><span><Icon name={icons[i] ?? "check"} /></span><h3>{s.name}</h3><p>{s.text}</p></li>)}</ol></div></section>
  );
}
export function Sketch({ locale, project }: { locale: Locale; project: Project }) {
  const c = content[locale].stories.compare, wire = project.wire[locale], main = pick(project, locale, "screen"), sizes = "(max-width: 760px) 92vw, 1160px";
  if (!wire || !main) return null;
  return (
    <section className="section"><div className="wrap"><div className="head" data-reveal><h2>{c.title}</h2><p className="lead">{c.text}</p></div>
      <Compare label={c.drag} names={[c.before, c.after]} before={<Screen shot={{ ...wire, alt: "" }} sizes={sizes} />} after={<Screen shot={main} sizes={sizes} />} /></div></section>
  );
}
/** A row of phone screens that drifts slightly as it passes. */
export function Phones({ locale }: { locale: Locale }) {
  const s = content[locale].stories.phones, shots = projects.filter((p) => p.kind === "concept").flatMap((p) => pick(p, locale, "phone", p.order % 2) ?? []).slice(0, 7);
  return (
    <section className="section phones"><div className="wrap head" data-reveal><h2>{s.title}</h2><p className="lead">{s.text}</p></div>
      <div className="phones-in" data-p="view" tabIndex={0} role="region" aria-label={s.title}>{shots.map((x, i) => <div key={x.src} style={nth(i)}><Screen shot={x} sizes="260px" /></div>)}</div></section>
  );
}
/** Technology names in two lines that slide with the scroll. */
export function Names({ lines }: { lines: string[][] }) {
  return <div className="names" data-p="view" aria-hidden="true">{lines.map((l, i) => <p key={i}>{[...l, ...l].map((x, j) => <span key={j}>{x}</span>)}</p>)}</div>;
}
