import { Demo } from "@/components/Demo";
import { Icon } from "@/components/Icon";
import { FaqList, Picture, Posts } from "@/components/Parts";
import { Reel } from "@/components/Reel";
import { Cta } from "@/components/Shell";
import { Build, Names, Problems, Rail, Say } from "@/components/Stories";
import { company } from "@/content/company";
import { articles } from "@/lib/articles";
import { definePage } from "@/lib/page";
import { hasClientWork, pictureFor } from "@/lib/projects";
import { href, serviceHref, serviceKeys } from "@/lib/site";
import "@/styles/home.css";
import "@/styles/stories.css";

const { generateMetadata, Page } = definePage("home", (t, locale) => {
  const h = t.home, tools = h.tech.map((x) => x.tools.split(" · ")), reel = (kind: string, n: string) => `/hero/${kind}-${locale}/${n}.webp`;
  return (
    <>
      <section className="reel" data-p="pin"><div className="reel-pin">
        <div className="wrap reel-text"><h1>{h.h1}</h1><p className="lead">{h.lead}</p>
          <div className="acts-row"><a className="btn" href={href(locale, "contact")}>{t.common.quote}</a><a className="btn ghost" href={href(locale, "work")}>{t.common.seeWork}</a></div></div>
        <Reel lang={locale}><picture>
          <source media="(max-width: 760px) and (prefers-reduced-motion: reduce)" srcSet={reel("tall", "70")} width={810} height={990} /><source media="(max-width: 760px)" srcSet={reel("tall", "00")} width={810} height={990} />
          <source media="(prefers-reduced-motion: reduce)" srcSet={reel("wide", "94")} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={reel("wide", "00")} width={1440} height={810} alt="" fetchPriority="high" /></picture></Reel>
        <p className="reel-hint" aria-hidden="true">{t.stories.scroll}<Icon name="down" /></p><p className="reel-note">{h.heroNote}</p>
      </div></section>

      <section className="section who"><div className="wrap"><h2>{h.aboutTitle}</h2><Say text={h.aboutText} /><a className="link" href={href(locale, "about")}>{h.aboutMore}</a></div></section>

      <section className="section soft"><div className="wrap"><div className="head" data-reveal><h2>{h.servicesTitle}</h2><p className="lead">{h.servicesLead}</p></div>
        <ul className="bento">{serviceKeys.map((k) => { const s = t.services[k], p = pictureFor(k, locale, ""); return (
          <li key={k} data-reveal><div><h3><a href={serviceHref(locale, k)}>{s.name}<Icon name="arrow" flip /></a></h3><p>{s.card}</p></div><Picture {...p} sizes="(max-width: 760px) 92vw, 700px" /></li>); })}</ul><p className="cap">{h.heroNote}</p></div></section>

      <Rail locale={locale} title={h.workTitle} lead={hasClientWork ? h.workLead : h.workLeadConcepts} />
      <Problems locale={locale} />
      <Build locale={locale} />
      <section className="section dark try"><div className="wrap"><div className="head"><h2>{t.stories.demo.title}</h2><p className="lead">{t.stories.demo.lead}</p></div><Demo t={t.stories.demo} /><p className="cap">{t.stories.demo.note}</p></div></section>

      <section className="section plan-call"><div className="wrap"><figure className="cover"><Picture src="/renders/plan.webp" alt="" sizes="(max-width: 960px) 92vw, 620px" height={1000} /></figure><div data-reveal><h2>{t.plan.homeTitle}</h2><p className="lead">{t.plan.homeText}</p><a className="btn" href={href(locale, "plan")}>{t.plan.open}<Icon name="arrow" flip /></a></div></div></section>

      {company.industries.length > 0 && <section className="section soft"><div className="wrap"><div className="head"><h2>{h.industriesTitle}</h2><p className="lead">{h.industriesLead}</p></div>
        <ul className="plain-3">{company.industries.map((x) => <li key={x.name.en}><h3>{x.name[locale]}</h3><p className="muted">{x.text[locale]}</p></li>)}</ul></div></section>}

      <section className="section why"><div className="wrap"><div className="head" data-reveal><h2>{h.whyTitle}</h2><p className="lead">{h.whyLead}</p></div>
        <ul>{h.why.map((x) => <li key={x.name} data-reveal><Icon name="check" /><h3>{x.name}</h3><p>{x.text}</p></li>)}</ul></div></section>

      <section className="section soft techs"><Names lines={[[...tools[0]!, ...tools[1]!], [...tools[2]!, ...tools[3]!, "TypeScript"]]} /><div className="wrap split"><div data-reveal><h2>{h.techTitle}</h2><p className="lead after">{h.techLead}</p></div>
        <dl className="tech">{h.tech.map((x) => <div key={x.area}><dt>{x.area}</dt><dd><strong className="ltr">{x.tools}</strong><span>{x.why}</span></dd></div>)}</dl></div></section>

      <FaqList title={h.faqTitle} items={h.faq} />
      <section className="section blog-row"><div className="wrap"><div className="head"><h2>{h.postsTitle}</h2><a className="link" href={href(locale, "blog")}>{t.common.allPosts}</a></div><Posts locale={locale} items={articles[locale].slice(0, 3)} /></div></section>
      <Cta locale={locale} />
    </>
  );
});
export { generateMetadata };
export default Page;
