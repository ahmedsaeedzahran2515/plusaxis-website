import { Icon } from "@/components/Icon";
import { Picture } from "@/components/Parts";
import { Crumbs, Cta } from "@/components/Shell";
import { company } from "@/content/company";
import { definePage } from "@/lib/page";
import "@/styles/pages.css";

const { generateMetadata, Page } = definePage("about", (t, locale, page) => {
  const a = t.about, facts = [[a.founded, company.founded], [a.location, company.location[locale]]].filter(([, v]) => v);
  return (
    <>
      <section className="intro dark a-intro"><div className="wrap"><div><Crumbs locale={locale} page={page} /><h1>{a.h1}</h1><p className="lead">{a.lead}</p></div><Picture src="/renders/about.webp" alt={t.stories.pictures.about ?? ""} sizes="(max-width: 960px) 92vw, 720px" height={1000} first /></div></section>
      <section className="section"><div className="wrap split"><h2>{a.whoTitle}</h2><div className="who-text">{a.who.map((x) => <p key={x}>{x}</p>)}{facts.length > 0 && <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}</div></div></section>
      <section className="section tight"><div className="wrap aims"><div><h2>{a.visionTitle}</h2><p>{a.vision}</p></div><div><h2>{a.missionTitle}</h2><p>{a.mission}</p></div></div></section>
      <section className="section"><div className="wrap split"><h2>{a.valuesTitle}</h2><dl className="values">{a.values.map((x) => <div key={x.name}><dt>{x.name}</dt><dd>{x.text}</dd></div>)}</dl></div></section>
      <section className="section soft" id="process"><div className="wrap"><div className="head"><h2>{a.processTitle}</h2><p className="lead">{a.processLead}</p></div>
        <ol className="stages" data-p="view">{a.stages.map((s) => <li key={s.name} data-reveal><div><h3>{s.name}</h3><p>{s.text}</p></div>
          <div><h4>{a.get}</h4><ul className="ticks">{s.get.map((x) => <li key={x}><Icon name="check" />{x}</li>)}</ul></div><div><h4>{a.need}</h4><ul className="dots">{s.need.map((x) => <li key={x}>{x}</li>)}</ul></div></li>)}</ol></div></section>
      <section className="section"><div className="wrap"><h2>{a.changeTitle}</h2><dl className="values one">{a.change.map((x) => <div key={x.q}><dt>{x.q}</dt><dd>{x.a}</dd></div>)}</dl></div></section>
      {company.team.length > 0 && <section className="section soft"><div className="wrap"><h2>{a.teamTitle}</h2><ul className="plain-3 after">{company.team.map((p) => <li key={p.name.en}><h3>{p.name[locale]}</h3><p className="muted">{p.role[locale]}</p></li>)}</ul></div></section>}
      <Cta locale={locale} />
    </>
  );
});
export { generateMetadata };
export default Page;
