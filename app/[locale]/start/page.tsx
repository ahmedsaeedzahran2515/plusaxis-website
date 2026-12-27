import { BriefForm } from "@/components/BriefForm";
import { Crumbs } from "@/components/Shell";
import { definePage } from "@/lib/page";
import "@/styles/form.css";

const { generateMetadata, Page } = definePage("start", (t, locale) => (
  <section className="dark"><Crumbs locale={locale} page="start" />
    <div className="wrap st-hero"><h1>{t.startPage.h1}</h1><p className="lead">{t.startPage.lead}</p></div>
    <div className="wrap st-form"><BriefForm t={t.startPage.form} lang={locale} comma={t.dir === "rtl" ? "، " : ", "} /></div>
  </section>
));
export { generateMetadata };
export default Page;
