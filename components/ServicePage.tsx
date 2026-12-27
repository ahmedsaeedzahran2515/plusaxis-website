import type { ReactNode } from "react";
import { content, type Locale, type ServiceKey } from "@/content";
import { href } from "@/lib/site";
import { ServiceArt } from "./Art";
import { Icon } from "./Icon";
import { Crumbs, Next } from "./Shell";

type Section = "problems" | "get" | "run" | "tech" | "faq";
type Ground = "dark" | "tone" | "light";
/** Each service has its own opening, order of sections and way of showing the same kinds of facts. */
const plan: Record<ServiceKey, { hero: Ground; next: "red" | "tone"; sections: [Section, Ground, string][] }> = {
  web: { hero: "dark", next: "red", sections: [["problems", "light", "ledger"], ["get", "light", "index"], ["run", "dark", "across"], ["tech", "tone", "rows"], ["faq", "light", "side"]] },
  mobile: { hero: "light", next: "red", sections: [["problems", "dark", "talk"], ["run", "tone", "climb"], ["get", "light", "tiles"], ["tech", "dark", "pairs"], ["faq", "light", "wide"]] },
  integration: { hero: "tone", next: "red", sections: [["run", "dark", "climb"], ["problems", "light", "ledger"], ["tech", "light", "pairs"], ["get", "dark", "index"], ["faq", "tone", "side"]] },
  design: { hero: "light", next: "red", sections: [["tech", "dark", "rows"], ["problems", "tone", "talk"], ["get", "light", "tiles"], ["run", "light", "across"], ["faq", "dark", "wide"]] },
};

export function ServicePage({ locale, of }: { locale: Locale; of: ServiceKey }) {
  const t = content[locale], s = t.services[of], p = plan[of];
  const body: Record<Section, (kind: string) => ReactNode> = {
    problems: (kind) => (<><h2>{s.problemsTitle}</h2>
      <dl className={kind}>{s.problems.map((x) => <div key={x.before}><dt><span className="tagword">{t.serviceLabels.before}</span>{x.before}</dt><dd><span className="tagword">{t.serviceLabels.after}</span>{x.after}</dd></div>)}</dl></>),
    get: (kind) => (<><h2>{s.getTitle}</h2><ul className={kind}>{s.get.map((x) => <li key={x.name}><h3>{x.name}</h3><p>{x.text}</p></li>)}</ul></>),
    run: (kind) => (<><h2>{s.runTitle}</h2><ol className={kind}>{s.run.map((x) => <li key={x.name}><i aria-hidden="true"><Icon name="plus" /></i><h3>{x.name}</h3><p>{x.text}</p></li>)}</ol></>),
    tech: (kind) => (<><div className="head"><h2>{s.techTitle}</h2><p className="lead">{s.techLead}</p></div><dl className={kind}>{s.tech.map((x) => <div key={x.choice}><dt>{x.choice}</dt><dd>{x.why}</dd></div>)}</dl></>),
    faq: (kind) => (<div className={`faq ${kind}`}><h2>{s.faqTitle}</h2><div>{s.faq.map((x) => <details key={x.q}><summary><h3>{x.q}</h3><Icon name="plus" /></summary><p>{x.a}</p></details>)}</div></div>),
  };
  return (
    <>
      <section className={`s-hero ${of} ${p.hero}`}>
        <Crumbs locale={locale} page={of} />
        <div className="wrap s-hero-in"><div className="s-hero-text"><h1>{s.h1}</h1><p className="lead">{s.lead}</p><a className="btn" href={href(locale, "start")}>{t.common.start}</a></div>
          <div className="s-hero-art"><ServiceArt of={of} t={t.home.art} d={t.home.demo} /></div></div>
      </section>
      {p.sections.map(([name, ground, kind], i) => <section key={name} className={`section s-sec ${ground}${p.sections[i - 1]?.[1] === ground ? " joined" : ""}`}><div className="wrap">{body[name](kind)}</div></section>)}
      <Next locale={locale} title={s.nextTitle} text={s.nextText} ground={p.next} />
    </>
  );
}
