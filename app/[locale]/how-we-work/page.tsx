import { Icon } from "@/components/Icon";
import { Crumbs, Next } from "@/components/Shell";
import { definePage } from "@/lib/page";
import "@/styles/pages.css";

const { generateMetadata, Page } = definePage("process", (t, locale) => {
  const p = t.process, h = t.home;
  return (
    <>
      <section className="dark"><Crumbs locale={locale} page="process" /><div className="wrap p-hero"><h1>{p.h1}</h1><p className="lead">{p.lead}</p></div></section>
      <ol className="stages">
        {p.stages.map((s, i) => (
          <li key={s.name} className={i % 2 ? "light" : "tone"}><div className="wrap stage">
            <div className="stage-node" aria-hidden="true"><Icon name="plus" /></div>
            <div className="stage-main"><h2>{s.name}</h2><p className="stage-sum">{s.summary}</p><p className="muted measure">{s.detail}</p></div>
            <div className="stage-lists"><div><h3>{h.get}</h3><ul>{s.get.map((x) => <li key={x}>{x}</li>)}</ul></div><div><h3>{h.need}</h3><ul>{s.need.map((x) => <li key={x}>{x}</li>)}</ul></div></div>
            <p className="stage-dec"><i aria-hidden="true"><Icon name="check" /></i><span><span className="muted">{h.decision}</span><strong>{s.decision}</strong></span></p>
          </div></li>
        ))}
      </ol>
      <section className="section dark"><div className="wrap change"><h2>{p.changeTitle}</h2><dl>{p.change.map((c) => <div key={c.q}><dt>{c.q}</dt><dd>{c.a}</dd></div>)}</dl></div></section>
      <Next locale={locale} title={p.nextTitle} text={p.nextText} />
    </>
  );
});
export { generateMetadata };
export default Page;
