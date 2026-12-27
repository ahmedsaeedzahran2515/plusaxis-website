import { Icon } from "@/components/Icon";
import { FaqList, Posts, Screen, WorkCard, pick } from "@/components/Parts";
import { Cta } from "@/components/Shell";
import { company } from "@/content/company";
import { articles } from "@/lib/articles";
import { definePage } from "@/lib/page";
import { hasClientWork, projects } from "@/lib/projects";
import { href, serviceHref, serviceKeys } from "@/lib/site";
import "@/styles/home.css";

const { generateMetadata, Page } = definePage("home", (t, locale) => {
  const h = t.home, lead = projects[0], phone = projects.findLast((p) => p !== lead && p.services.includes("mobile") && pick(p, locale, "phone"));
  const heroScreen = lead && pick(lead, locale, "screen"), heroPhone = phone && pick(phone, locale, "phone");
  return (
    <>
      <section className="hero"><div className="wrap">
        <div className="hero-text"><h1>{h.h1}</h1><p className="lead">{h.lead}</p>
          <div className="acts-row"><a className="btn" href={href(locale, "contact")}>{t.common.quote}</a><a className="btn ghost" href={href(locale, "work")}>{t.common.seeWork}</a></div></div>
        <figure className="hero-art"><div className="stage">{heroScreen && <Screen shot={heroScreen} sizes="(max-width: 960px) 92vw, 760px" first />}{heroPhone && <Screen shot={heroPhone} sizes="210px" first />}</div>
          {!hasClientWork && <figcaption>{h.heroNote}</figcaption>}</figure>
      </div></section>

      <section className="section who"><div className="wrap split"><h2>{h.aboutTitle}</h2><div><p className="say">{h.aboutText}</p><a className="link" href={href(locale, "about")}>{h.aboutMore}</a></div></div></section>

      <section className="section soft"><div className="wrap"><div className="head"><h2>{h.servicesTitle}</h2><p className="lead">{h.servicesLead}</p></div>
        <ul className="serv">{serviceKeys.map((k) => { const s = t.services[k]; return (
          <li key={k}><h3><a href={serviceHref(locale, k)}>{s.name}<Icon name="arrow" flip /></a></h3><p>{s.card}</p><ul className="tags">{s.tags.map((x) => <li key={x}>{x}</li>)}</ul></li>); })}</ul></div></section>

      <section className="section"><div className="wrap"><div className="head"><h2>{h.workTitle}</h2><p className="lead">{hasClientWork ? h.workLead : h.workLeadConcepts}</p></div>
        <div className="work-mix">{projects.slice(0, 4).map((p, i) => <WorkCard key={p.slug} project={p} locale={locale} wide={i % 4 === 0 || i % 4 === 3} />)}</div>
        <a className="link more" href={href(locale, "work")}>{t.common.allWork}</a></div></section>

      {company.industries.length > 0 && <section className="section soft"><div className="wrap"><div className="head"><h2>{h.industriesTitle}</h2><p className="lead">{h.industriesLead}</p></div>
        <ul className="plain-3">{company.industries.map((x) => <li key={x.name.en}><h3>{x.name[locale]}</h3><p className="muted">{x.text[locale]}</p></li>)}</ul></div></section>}

      <section className="section dark"><div className="wrap split why"><div className="stay"><h2>{h.whyTitle}</h2><p className="lead">{h.whyLead}</p></div>
        <ul>{h.why.map((x) => <li key={x.name}><Icon name="check" /><div><h3>{x.name}</h3><p>{x.text}</p></div></li>)}</ul></div></section>

      <section className="section"><div className="wrap"><div className="head"><h2>{h.processTitle}</h2><a className="link" href={`${href(locale, "about")}#process`}>{h.processMore}</a></div>
        <ol className="line-4">{t.about.stages.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.summary}</p></li>)}</ol></div></section>

      <section className="section soft"><div className="wrap split"><div><h2>{h.techTitle}</h2><p className="lead after">{h.techLead}</p></div>
        <dl className="tech">{h.tech.map((x) => <div key={x.area}><dt>{x.area}</dt><dd><strong className="ltr">{x.tools}</strong><span>{x.why}</span></dd></div>)}</dl></div></section>

      <FaqList title={h.faqTitle} items={h.faq} />
      <section className="section blog-row"><div className="wrap"><div className="head"><h2>{h.postsTitle}</h2><a className="link" href={href(locale, "blog")}>{t.common.allPosts}</a></div><Posts locale={locale} items={articles[locale].slice(0, 3)} /></div></section>
      <Cta locale={locale} />
    </>
  );
});
export { generateMetadata };
export default Page;
