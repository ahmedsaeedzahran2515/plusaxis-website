import { ServiceArt } from "@/components/Art";
import { Icon } from "@/components/Icon";
import { Rail } from "@/components/Rail";
import { Stack } from "@/components/Stack";
import { stackFaces } from "@/components/StackFaces";
import { TwoScreens } from "@/components/TwoScreens";
import { definePage } from "@/lib/page";
import { href, serviceKeys } from "@/lib/site";
import "@/styles/stack.css";
import "@/styles/art.css";
import "@/styles/home.css";

const { generateMetadata, Page } = definePage("home", (t, locale) => {
  const h = t.home, rtl = t.dir === "rtl", s = h.stack;
  return (
    <>
      <div className="wrap hero">
        <div><h1>{h.h1}</h1><p className="lead dark">{h.lead}</p>
          <div className="cta"><a className="btn" href={href(locale, "start")}>{t.common.start}<Icon name="arrow" flip /></a><a className="btn quiet" href="#services">{h.see}</a></div></div>
        <Stack rtl={rtl} faces={stackFaces(s, rtl)} text={{ label: s.label, hint: s.hint, turnLeft: s.turnLeft, turnRight: s.turnRight, layers: s.layers }} />
      </div>
      <section id="services" className="section svc dark"><div className="wrap">
        <div className="head"><h2>{h.servicesTitle}</h2><p className="lead">{h.servicesLead}</p></div>
        <div className="bento">{serviceKeys.map((k) => (
          <article key={k} className={`card ${k} ${k === "design" ? "light" : "tone"}`}>
            <div className="card-text"><h3><a href={href(locale, k)}>{t.services[k].name}</a></h3><p>{t.services[k].card}</p></div>
            <div className="card-art"><ServiceArt of={k} t={h.art} d={h.demo} /></div>
          </article>))}</div>
      </div></section>
      <section className="section light"><div className="wrap">
        <div className="head"><h2>{h.processTitle}</h2><p className="lead">{h.processLead}</p></div>
        <Rail rtl={rtl} text={{ title: h.processTitle, get: h.get, need: h.need, decision: h.decision }} steps={t.process.stages.map(({ name, summary, get, need, decision }) => ({ name, summary, get, need, decision }))} />
        <p className="after"><a className="link" href={href(locale, "process")}>{h.processMore}</a></p>
      </div></section>
      <section className="section tone"><div className="wrap">
        <div className="head"><h2>{h.demoTitle}</h2><p className="lead">{h.demoLead}</p></div>
        <TwoScreens t={h.demo} />
        <p className="after"><a className="link" href={href(locale, "demos")}>{h.demoMore}</a></p>
      </div></section>
      <section className="section red go"><div className="wrap">
        <div><h2>{h.startTitle}</h2><p className="lead">{h.startLead}</p></div>
        <div><ul>{h.startPoints.map((p) => <li key={p}><Icon name="check" />{p}</li>)}</ul><a className="btn ink" href={href(locale, "start")}>{t.common.start}<Icon name="arrow" flip /></a></div>
      </div></section>
    </>
  );
});
export { generateMetadata };
export default Page;
