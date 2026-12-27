import { ServiceArt } from "@/components/Art";
import { Crumbs, Next } from "@/components/Shell";
import { definePage } from "@/lib/page";
import { href, serviceKeys } from "@/lib/site";
import "@/styles/art.css";
import "@/styles/pages.css";

const { generateMetadata, Page } = definePage("services", (t, locale) => {
  const p = t.servicesPage;
  return (
    <>
      <section className="light over"><Crumbs locale={locale} page="services" />
        <div className="wrap over-in"><h1>{p.h1}</h1><p className="lead">{p.lead}</p></div>
        <div className="wrap match"><div><h2>{p.matchTitle}</h2><p className="muted">{p.matchLead}</p></div>
          <ul>{p.matches.map((m) => <li key={m.say}><p className="match-say">{m.say}</p><div><p className="muted">{m.why}</p><a className="link" href={href(locale, m.service)}>{t.services[m.service].name}</a></div></li>)}</ul></div>
      </section>
      <section className="strata" aria-label={t.common.links.services}>
        {serviceKeys.map((k) => (
          <article key={k} className={`stratum ${k} ${k === "design" ? "light" : k === "mobile" ? "tone" : "dark"}`}><div className="wrap">
            <div><h2>{t.services[k].name}</h2><p className="lead">{t.services[k].lead}</p><a className="btn" href={href(locale, k)} aria-label={`${p.open}: ${t.services[k].name}`}>{p.open}</a></div>
            <div className="stratum-art"><ServiceArt of={k} t={t.home.art} d={t.home.demo} /></div>
          </div></article>))}
      </section>
      <section className="section tone"><div className="wrap together"><h2>{p.togetherTitle}</h2><p>{p.together}</p></div></section>
      <Next locale={locale} title={t.home.startTitle} text={t.home.startLead} />
    </>
  );
});
export { generateMetadata };
export default Page;
