import { BriefForm } from "@/components/BriefForm";
import { Icon } from "@/components/Icon";
import { Picture } from "@/components/Parts";
import { Crumbs } from "@/components/Shell";
import { company } from "@/content/company";
import { definePage } from "@/lib/page";
import { projects } from "@/lib/projects";
import { contacts, href, serviceKeys } from "@/lib/site";
import type { Locale } from "@/content";
import "@/styles/form.css";
import "@/styles/pages.css";

const likes = (l: Locale, text: string) => Object.fromEntries(projects.map((p) => [p.slug, { type: p.services.find((s) => serviceKeys.includes(s)) ?? ("unsure" as const), text: `${text} ${p.title[l]}` }]));

const { generateMetadata, Page } = definePage("contact", (t, locale, page) => {
  const p = t.contactPage, ways = contacts(t.common);
  return (
    <>
      <section className="intro dark a-intro c-intro"><div className="wrap"><div><Crumbs locale={locale} page={page} /><h1>{p.h1}</h1><p className="lead">{p.lead}</p><p className="after"><a className="link" href={href(locale, "plan")}>{t.plan.homeTitle} {t.plan.open}</a></p>
        {ways.length > 0 && <div className="ways"><h2>{p.waysTitle}</h2>{ways.map((w) => <a key={w.url} className="btn ghost" href={w.url}><Icon name={w.kind} /><bdi>{w.label}</bdi></a>)}</div>}</div><Picture src="/renders/contact.webp" alt="" sizes="(max-width: 960px) 92vw, 900px" height={1000} first /></div></section>
      <section className="section tight"><div className="wrap"><BriefForm t={p.form} lang={locale} comma={t.dir === "rtl" ? "، " : ", "} whatsapp={company.whatsapp} mailbox={company.email} likes={likes(locale, p.form.like)}
        services={[...serviceKeys.map((k) => ({ key: k, name: t.services[k].name })), { key: "unsure" as const, name: p.form.unsure }]} /></div></section>
      <section className="section soft"><div className="wrap"><h2>{p.nextTitle}</h2><ol className="line-4 three after">{p.next.map((x) => <li key={x.name}><h3>{x.name}</h3><p>{x.text}</p></li>)}</ol></div></section>
    </>
  );
});
export { generateMetadata };
export default Page;
