import { Picture } from "@/components/Parts";
import { Planner } from "@/components/Planner";
import { Crumbs } from "@/components/Shell";
import { planKinds } from "@/content/types";
import { definePage } from "@/lib/page";
import { projects } from "@/lib/projects";
import { href, workHref } from "@/lib/site";
import "@/styles/form.css";
import "@/styles/pages.css";

const { generateMetadata, Page } = definePage("plan", (t, locale, page) => (
  <>
    <section className="intro dark a-intro c-intro"><div className="wrap"><div><Crumbs locale={locale} page={page} /><h1>{t.plan.h1}</h1><p className="lead">{t.plan.lead}</p></div><Picture src="/renders/plan.webp" alt="" sizes="(max-width: 960px) 92vw, 900px" height={1000} first /></div></section>
    <section className="section"><div className="wrap"><Planner t={t.plan} needs={t.contactPage.form.needsList} contact={href(locale, "contact")}
      concepts={Object.fromEntries(planKinds.flatMap((k) => { const p = projects.find((x) => x.slug === `${k}-concept`); return p ? [[k, { href: workHref(locale, p.slug), title: p.title[locale] }]] : []; }))} /></div></section>
  </>
));
export { generateMetadata };
export default Page;
