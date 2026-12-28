import type { ReactNode } from "react";
import { content, locales, type Locale } from "@/content";
import { company } from "@/content/company";
import type { StaticKey } from "@/content/types";
import { contacts, href, serviceHref, serviceKeys } from "@/lib/site";
import { trail, type PageInfo } from "@/lib/pages";
import { pictureFor } from "@/lib/projects";
import { pageJsonLd } from "@/lib/seo";
import { Icon } from "./Icon";
import { LangLink } from "./LangLink";
import { Logo } from "./Logo";
import { Motion } from "./Motion";
import { Picture } from "./Parts";

const nav: StaticKey[] = ["services", "work", "plan", "about", "blog"];

export function Shell({ locale, page, children }: { locale: Locale; page: PageInfo | null; children: ReactNode }) {
  const t = content[locale], c = t.common, ways = contacts(c), wa = ways.find((w) => w.kind === "whatsapp");
  const other = locales.find((l) => l !== locale) as Locale;
  const section = page && (page.kind === "static" ? page.key : { service: "services", project: "work", article: "blog" }[page.kind]);
  const link = (k: StaticKey) => <a key={k} href={href(locale, k)} aria-current={section === k ? (page?.kind === "static" ? "page" : "true") : undefined}>{c.links[k]}</a>;
  const over = section === "home";
  const onContact = section === "contact";
  return (
    <>
      {page && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd(locale, page)).replace(/</g, "\\u003c") }} />}
      <a className="skip" href="#main">{c.skip}</a>
      <header className={over ? "top over" : "top"}><div className="wrap">
        <a className="logo" href={href(locale, "home")} aria-label={c.home}><Logo on="light" alt="" />{over && <Logo alt="" />}</a>
        <nav className="nav" aria-label={c.mainNav}>{link("services")}<button type="button" className="more-btn" popoverTarget="services-menu" aria-label={c.allServices}><Icon name="chevron" /></button>{nav.slice(1).map(link)}</nav>
        <div className="acts">
          <LangLink to={other} href={`/${other}${page?.path ?? ""}`} label={t.otherLangName} />
          {wa && <a className="icon-btn" href={wa.url} aria-label={c.whatsapp}><Icon name="whatsapp" /></a>}
          <a className="btn" href={href(locale, "contact")} aria-current={onContact ? "page" : undefined}>{c.quote}</a>
          <button type="button" className="menu-btn" popoverTarget="menu" aria-label={c.menu}><Icon name="menu" /></button>
        </div>
      </div></header>
      <nav id="services-menu" popover="auto" className="drop" aria-label={c.links.services}><ul className="wrap">{serviceKeys.map((k) => <li key={k}><Picture {...pictureFor(k, locale, "")} sizes="280px" /><a href={serviceHref(locale, k)}>{t.services[k].name}</a><p>{t.services[k].tags.slice(0, 3).join(" · ")}</p></li>)}</ul></nav>
      <nav id="menu" popover="auto" className="menu" aria-label={c.menu}>{nav.map(link)}<a className="btn" href={href(locale, "contact")}>{c.quote}</a></nav>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className={onContact ? "foot dark" : "foot dark docked"}><div className="wrap">
        <div className="foot-in">
          <div><div className="foot-logo"><Logo alt="" lazy /></div><p>{c.footerLine}</p></div>
          <nav aria-labelledby="f-services"><h2 id="f-services">{c.links.services}</h2><ul>{serviceKeys.map((k) => <li key={k}><a href={serviceHref(locale, k)}>{t.services[k].name}</a></li>)}</ul></nav>
          <nav aria-labelledby="f-site"><h2 id="f-site">{company.name}</h2><ul>{(["work", "plan", "about", "blog"] as const).map((k) => <li key={k}><a href={href(locale, k)}>{c.links[k]}</a></li>)}</ul></nav>
          <div><h2>{c.contact}</h2><ul><li><a href={href(locale, "contact")}>{c.quote}</a></li>
            {ways.map((w) => <li key={w.url}><a href={w.url}><bdi>{w.label}</bdi></a></li>)}{company.location[locale] && <li className="foot-place">{company.location[locale]}</li>}{company.social.map((s) => <li key={s.url}><a href={s.url} rel="me">{s.label}</a></li>)}</ul></div>
        </div>
        <div className="foot-end"><p>{c.note}</p><ul>{(["privacy", "terms"] as const).map((k) => <li key={k}><a href={href(locale, k)}>{c.links[k]}</a></li>)}</ul></div>
      </div></footer>
      <Motion />
      {!onContact && <div className="dock"><a className="btn" href={href(locale, "contact")}>{c.quote}</a>{wa && <a className="btn ghost" href={wa.url}><Icon name="whatsapp" />{c.whatsapp}</a>}</div>}
    </>
  );
}

export function Crumbs({ locale, page }: { locale: Locale; page: PageInfo }) {
  return (
    <nav className="crumbs" aria-label={content[locale].common.breadcrumb}><ol>
      {trail(locale, page).map((p) => <li key={p.path}><a href={`/${locale}${p.path}`}>{p.name}</a></li>)}<li aria-current="page">{page.name}</li>
    </ol></nav>
  );
}

/** The closing call to action, with every contact method that exists. */
export function Cta({ locale, title, about = "" }: { locale: Locale; title?: string; about?: string }) {
  const t = content[locale], ways = contacts(t.common);
  return (
    <section className="cta red"><figure aria-hidden="true"><Picture src={`/renders/mobile-${locale}.webp`} alt="" sizes="(max-width: 960px) 92vw, 760px" /></figure><div className="wrap"><div data-reveal><h2>{title ?? t.cta.title}</h2><p>{t.cta.text}</p></div>
      <div className="cta-acts"><a className="btn ink" href={`${href(locale, "contact")}${about}`}>{t.common.quote}<Icon name="arrow" flip /></a>{ways.map((w) => <a key={w.url} className="btn line" href={w.url}><Icon name={w.kind} /><bdi>{w.label}</bdi></a>)}</div><p className="cap">{t.home.heroNote}</p></div></section>
  );
}
