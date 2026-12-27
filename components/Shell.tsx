import type { ReactNode } from "react";
import { content, locales, type Locale, type PageKey } from "@/content";
import { company } from "@/content/company";
import { href, serviceKeys } from "@/lib/site";
import { pageJsonLd, pageName } from "@/lib/seo";
import { Icon } from "./Icon";
import { LangLink } from "./LangLink";
import { Logo } from "./Logo";

const nav = ["services", "process", "demos", "about"] as const;

export function Shell({ locale, page, children }: { locale: Locale; page: PageKey | null; children: ReactNode }) {
  const t = content[locale], c = t.common;
  const other = locales.find((l) => l !== locale) as Locale;
  const inServices = page !== null && page in t.services;
  const links = nav.map((k) => <a key={k} href={href(locale, k)} aria-current={page === k ? "page" : inServices && k === "services" ? "true" : undefined}>{c.links[k]}</a>);
  const contacts: { label: string; url: string }[] = [
    ...(company.email ? [{ label: company.email, url: `mailto:${company.email}` }] : []),
    ...(company.phone ? [{ label: company.phone, url: `tel:${company.phone.replace(/[^+\d]/g, "")}` }] : []),
    ...(company.whatsapp ? [{ label: "WhatsApp", url: `https://wa.me/${company.whatsapp}` }] : []),
    ...company.social,
  ];
  return (
    <>
      {page && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd(locale, page)).replace(/</g, "\\u003c") }} />}
      <a className="skip" href="#main">{c.skip}</a>
      <header className="top"><div className="wrap">
        <a className="logo" href={href(locale, "home")} aria-label={c.home}><Logo alt="" /></a>
        <nav className="nav" aria-label={c.mainNav}>{links}</nav>
        <div className="acts">
          <LangLink to={other} href={href(other, page ?? "home")} label={t.otherLangName} />
          <a className="btn" href={href(locale, "start")}>{c.start}</a>
          <button type="button" className="menu-btn" popoverTarget="menu" aria-label={c.menu}><Icon name="menu" /></button>
        </div>
      </div></header>
      <nav id="menu" popover="auto" className="menu" aria-label={c.menu}>{links}<a className="btn" href={href(locale, "start")}>{c.start}</a></nav>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="foot"><div className="wrap">
        <div className="foot-in">
          <div><p className="foot-line">{c.footerLine}</p>
            {(contacts.length > 0 || company.location[locale]) && <ul aria-label={c.contact}>{company.location[locale] && <li>{company.location[locale]}</li>}{contacts.map((x) => <li key={x.url}><a href={x.url}><bdi>{x.label}</bdi></a></li>)}</ul>}
          </div>
          <nav aria-label={c.links.services}><ul>{serviceKeys.map((k) => <li key={k}><a href={href(locale, k)}>{t.services[k].name}</a></li>)}</ul></nav>
          <nav aria-label={c.footerNav}><ul>{(["process", "demos", "about", "start", "privacy"] as const).map((k) => <li key={k}><a href={href(locale, k)}>{c.links[k]}</a></li>)}</ul></nav>
        </div>
        <p className="foot-note">{c.illustrations}</p>
        <div className="foot-logo"><Logo alt="" lazy /></div>
      </div></footer>
    </>
  );
}

export function Crumbs({ locale, page }: { locale: Locale; page: PageKey }) {
  const t = content[locale];
  const trail: PageKey[] = page in t.services ? ["home", "services"] : ["home"];
  return (
    <nav className="wrap crumbs" aria-label={t.common.breadcrumb}><ol>
      {trail.map((p) => <li key={p}><a href={href(locale, p)}>{pageName(locale, p)}</a></li>)}<li aria-current="page">{pageName(locale, page)}</li>
    </ol></nav>
  );
}

export function Next({ locale, title, text, ground = "red" }: { locale: Locale; title: string; text: string; ground?: "red" | "tone" | "light" }) {
  return (
    <section className={`next ${ground}`}><div className="wrap"><div><h2>{title}</h2><p className={ground === "red" ? "" : "muted"}>{text}</p></div>
      <a className={ground === "red" ? "btn ink" : "btn"} href={href(locale, "start")}>{content[locale].common.start}<Icon name="arrow" flip /></a></div></section>
  );
}
