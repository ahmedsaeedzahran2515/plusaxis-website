import { Icon } from "@/components/Icon";
import { FaqList, Picture, WorkCard } from "@/components/Parts";
import { Crumbs, Cta } from "@/components/Shell";
import type { ServiceKey } from "@/content";
import { defineSlugPage } from "@/lib/page";
import { servicePage } from "@/lib/pages";
import { pictureFor, projectFor } from "@/lib/projects";
import { href, serviceHref, serviceKeys, serviceSlugs } from "@/lib/site";
import { Flow, Phones, Sketch } from "@/components/Stories";
import "@/styles/pages.css";
import "@/styles/stories.css";

export const dynamicParams = false;
export const generateStaticParams = () => serviceKeys.map((k) => ({ slug: serviceSlugs[k] }));
const keyOf = (slug: string) => serviceKeys.find((k) => serviceSlugs[k] === slug) as ServiceKey;

const { generateMetadata, Page } = defineSlugPage((l, slug) => servicePage(l, keyOf(slug)), (t, locale, page) => {
  if (page.kind !== "service") return null;
  const s = t.services[page.key], g = t.servicePage, related = projectFor(page.key).sort((a, b) => a.services.indexOf(page.key) - b.services.indexOf(page.key) || a.order - b.order), sketch = related.find((p) => p.slug === (page.key === "design" ? "learning-concept" : "property-concept"));
  return (
    <>
      <section className="intro s-intro"><div className="wrap"><div><Crumbs locale={locale} page={page} /><h1>{s.h1}</h1><p className="lead">{s.lead}</p>
        <div className="acts-row"><a className="btn" href={`${href(locale, "contact")}?type=${page.key}`}>{t.common.quote}</a></div></div>
        <figure className="cover"><Picture {...pictureFor(page.key, locale, t.stories.pictures[page.key] ?? "")} sizes="(max-width: 960px) 92vw, 640px" first /><figcaption>{t.home.heroNote}</figcaption></figure></div></section>
      <section className="section"><div className="wrap split"><h2>{g.forWho}</h2><ul className="for">{s.forWho.map((x) => <li key={x}>{x}</li>)}</ul></div></section>
      <section className="section soft"><div className="wrap"><h2>{g.includes}</h2><div className="inc"><dl>{s.includes.map((x) => <div key={x.name}><dt>{x.name}</dt><dd>{x.text}</dd></div>)}</dl>
        <aside><h3>{g.receive}</h3><ul className="ticks">{s.receive.map((x) => <li key={x}><Icon name="check" />{x}</li>)}</ul></aside></div></div></section>
      <section className="section"><div className="wrap"><h2>{g.steps}</h2><ol className="line-4 after">{s.steps.map((x) => <li key={x.name}><h3>{x.name}</h3><p>{x.text}</p></li>)}</ol></div></section>
      {page.key === "integration" && <Flow locale={locale} />}
      {page.key === "mobile" && <Phones locale={locale} />}
      {(page.key === "design" || page.key === "web") && sketch && <Sketch locale={locale} project={sketch} />}
      <section className="section soft"><div className="wrap split"><h2>{g.tech}</h2><dl className="tech">{s.tech.map((x) => <div key={x.name}><dt>{x.name}</dt><dd><span>{x.text}</span></dd></div>)}</dl></div></section>
      {related.length > 0 && <section className="section"><div className="wrap"><div className="head"><h2>{g.work}</h2><a className="link" href={href(locale, "work")}>{t.common.allWork}</a></div><div className="work-grid">{related.slice(0, 2).map((p) => <WorkCard key={p.slug} project={p} locale={locale} />)}</div></div></section>}
      <FaqList title={g.faq} items={s.faq} />
      <section className="section others"><div className="wrap split"><h2>{g.other}</h2><ul>{serviceKeys.filter((k) => k !== page.key).map((k) => <li key={k}><a href={serviceHref(locale, k)}>{t.services[k].name}<Icon name="arrow" flip /></a></li>)}</ul></div></section>
      <Cta locale={locale} about={`?type=${page.key}`} />
    </>
  );
});
export { generateMetadata };
export default Page;
