import { Crumbs } from "@/components/Shell";
import { company } from "@/content/company";
import { definePage } from "@/lib/page";
import "@/styles/pages.css";

const { generateMetadata, Page } = definePage("privacy", (t, locale) => {
  const p = t.privacy;
  return (
    <section className="light"><Crumbs locale={locale} page="privacy" />
      <div className="wrap legal"><div><h1>{p.h1}</h1><p className="lead">{p.lead}</p><p className="muted">{p.updated}</p></div>
        <div>{p.sections.map((s, i) => <section key={s.title}><h2>{s.title}</h2>{s.text.map((x) => <p key={x}>{x}</p>)}
          {i === p.sections.length - 1 && <p>{company.email ? <>{p.askWith} <a href={`mailto:${company.email}`}><bdi>{company.email}</bdi></a></> : p.askWithout}</p>}</section>)}</div></div>
    </section>
  );
});
export { generateMetadata };
export default Page;
