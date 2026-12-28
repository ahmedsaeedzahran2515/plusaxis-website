import { WorkCard } from "@/components/Parts";
import { Crumbs, Cta } from "@/components/Shell";
import { WorkFilter } from "@/components/WorkFilter";
import { definePage } from "@/lib/page";
import { hasClientWork, projects } from "@/lib/projects";
import { serviceKeys } from "@/lib/site";
import "@/styles/pages.css";

const { generateMetadata, Page } = definePage("work", (t, locale, page) => {
  const w = t.workPage;
  return (
    <>
      <section className="intro"><div className="wrap"><Crumbs locale={locale} page={page} /><h1>{w.h1}</h1><p className="lead">{hasClientWork ? w.lead : w.leadConcepts}</p></div></section>
      <section className="section tight"><div className="wrap">
        <WorkFilter label={w.filter} all={w.all} count={w.count} tags={projects.map((p) => p.services)} options={serviceKeys.filter((k) => projects.some((p) => p.services.includes(k))).map((k) => ({ key: k, name: t.services[k].name }))}>
          {projects.map((p) => <WorkCard key={p.slug} project={p} locale={locale} level={2} />)}
        </WorkFilter></div></section>
      <Cta locale={locale} />
    </>
  );
});
export { generateMetadata };
export default Page;
