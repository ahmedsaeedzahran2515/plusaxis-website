import { Icon } from "@/components/Icon";
import { ConceptTag, Screen, tint } from "@/components/Parts";
import { Crumbs, Cta } from "@/components/Shell";
import { definePage } from "@/lib/page";
import { coverFor } from "@/lib/projects";
import { serviceHref, serviceKeys } from "@/lib/site";
import "@/styles/pages.css";

const { generateMetadata, Page } = definePage("services", (t, locale, page) => {
  const s = t.servicesPage;
  return (
    <>
      <section className="intro"><div className="wrap"><Crumbs locale={locale} page={page} /><h1>{s.h1}</h1><p className="lead">{s.lead}</p></div></section>
      <section className="section tight"><div className="wrap serv-list">{serviceKeys.map((k) => { const x = t.services[k], c = coverFor(k, locale); return (
        <article key={k}><div><h2><a href={serviceHref(locale, k)}>{x.name}</a></h2><p className="muted">{x.card}</p>
          <ul className="ticks">{x.includes.slice(0, 4).map((i) => <li key={i.name}><Icon name="check" />{i.name}</li>)}</ul>
          <a className="btn ghost" href={serviceHref(locale, k)} aria-label={`${t.common.details}: ${x.name}`}>{t.common.details}<Icon name="arrow" flip /></a></div>
          {c && <div className={`serv-art ${c.shots[0]?.type}`} style={tint(c.project)}>{c.shots.map((s) => <Screen key={s.src} shot={s} sizes="(max-width: 960px) 92vw, 520px" />)}<ConceptTag project={c.project} locale={locale} /></div>}</article>); })}</div></section>
      <section className="section soft"><div className="wrap split"><h2>{s.chooseTitle}</h2>
        <ul className="choose-list">{s.choose.filter((c) => serviceKeys.includes(c.service)).map((c) => <li key={c.say}><h3>{c.say}</h3><p>{c.why}</p><a className="link" href={serviceHref(locale, c.service)}>{t.services[c.service].name}</a></li>)}</ul></div></section>
      <Cta locale={locale} />
    </>
  );
});
export { generateMetadata };
export default Page;
