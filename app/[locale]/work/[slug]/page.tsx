import { Demo } from "@/components/Demo";
import { Icon } from "@/components/Icon";
import { ConceptTag, Cover, Screen, pick, tint } from "@/components/Parts";
import { Crumbs, Cta } from "@/components/Shell";
import { defineSlugPage } from "@/lib/page";
import { projectPage } from "@/lib/pages";
import { hasTrial, projects, type Project } from "@/lib/projects";
import { serviceHref, workHref } from "@/lib/site";
import { Sketch } from "@/components/Stories";
import { Booking, Kitchen } from "@/components/Trials";
import "@/styles/form.css";
import "@/styles/pages.css";
import "@/styles/stories.css";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));
const find = (slug: string) => projects.find((p) => p.slug === slug) as Project;

const { generateMetadata, Page } = defineSlugPage((l, slug) => projectPage(l, find(slug)), (t, locale, page) => {
  if (page.kind !== "project") return null;
  const p = page.project, c = t.projectPage, x = t.stories.trials, next = projects[(projects.indexOf(p) + 1) % projects.length], hero = p.wire[locale] ? pick(p, locale, "screen") : undefined;
  const phones = p.images[locale].filter((s) => s.type === "phone" && s !== hero), screens = p.images[locale].filter((s) => s.type === "screen" && s !== hero);
  return (
    <>
      <section className="intro"><div className="wrap p-intro"><div><Crumbs locale={locale} page={page} /><ConceptTag project={p} locale={locale} /><h1>{page.h1}</h1><p className="lead">{p.summary[locale]}</p>{p.url && <a className="btn" href={p.url}>{c.visit}</a>}</div>
        <dl className="facts">{p.client && <div><dt>{c.client}</dt><dd>{p.client}</dd></div>}<div><dt>{c.industry}</dt><dd>{p.industry[locale]}</dd></div>
          <div><dt>{c.services}</dt><dd>{p.services.map((s) => <a key={s} href={serviceHref(locale, s)}>{t.services[s].name}</a>)}</dd></div><div><dt>{c.tech}</dt><dd className="p-tech">{p.tech.map((x) => <bdi key={x}>{x}</bdi>)}</dd></div></dl></div></section>
      <div className="wrap"><div className="p-hero" data-p="view"><Cover project={p} locale={locale} sizes="(max-width: 1280px) 96vw, 1280px" first /></div>{p.kind === "concept" && <p className="p-note">{t.common.conceptNote}</p>}</div>
      <section className="section"><div className="wrap p-story"><div><h2>{c.challenge}</h2>{p.challenge[locale].map((x) => <p key={x}>{x}</p>)}</div><div><h2>{c.solution}</h2>{p.solution[locale].map((x) => <p key={x}>{x}</p>)}</div></div></section>
      {hasTrial(p) && <section className="section dark try"><div className="wrap"><div className="head"><h2>{x.title}</h2><p className="lead">{{ "store-concept": t.stories.demo.lead, "clinic-concept": x.booking.lead, "restaurant-concept": x.kitchen.lead }[p.slug]}</p></div>
        {p.slug === "store-concept" && <Demo t={t.stories.demo} />}{p.slug === "clinic-concept" && <Booking t={x.booking} />}{p.slug === "restaurant-concept" && <Kitchen t={x.kitchen} />}<p className="cap">{x.note}</p></div></section>}
      <section className="p-screens" style={tint(p)}><div className="wrap"><h2 className="sr">{c.screens}</h2>
        {phones.length > 0 && <div className="p-phones"><div className="p-feat"><h2>{c.features}</h2><ul className="ticks">{p.features[locale].map((x) => <li key={x}><Icon name="check" />{x}</li>)}</ul></div>{phones.map((s) => <Screen key={s.src} shot={s} sizes="(max-width: 760px) 44vw, 330px" />)}</div>}
        {screens.map((s) => <Screen key={s.src} shot={s} sizes="(max-width: 760px) 92vw, 1160px" />)}</div></section>
      {phones.length === 0 && <section className="section"><div className="wrap split"><h2>{c.features}</h2><ul className="ticks">{p.features[locale].map((x) => <li key={x}><Icon name="check" />{x}</li>)}</ul></div></section>}
      <Sketch locale={locale} project={p} />
      {p.result && <section className="section"><div className="wrap split"><h2>{c.result}</h2><p className="say">{p.result[locale]}</p></div></section>}
      {next && next !== p && <section className="p-next"><div className="wrap"><div><p className="muted">{c.next}</p><h2><a href={workHref(locale, next.slug)}>{next.title[locale]}<Icon name="arrow" flip /></a></h2></div><Cover project={next} locale={locale} sizes="(max-width: 760px) 92vw, 560px" /></div></section>}
      <Cta locale={locale} title={c.like} about={`?like=${p.slug}`} />
    </>
  );
});
export { generateMetadata };
export default Page;
