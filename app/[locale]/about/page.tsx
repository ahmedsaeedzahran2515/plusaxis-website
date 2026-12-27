import { Logo } from "@/components/Logo";
import { Crumbs, Next } from "@/components/Shell";
import { definePage } from "@/lib/page";
import "@/styles/pages.css";

const { generateMetadata, Page } = definePage("about", (t, locale) => {
  const a = t.about;
  return (
    <>
      <section className="light"><Crumbs locale={locale} page="about" /><div className="wrap a-hero"><h1>{a.h1}</h1><p className="lead">{a.lead}</p></div></section>
      <section className="section light joined"><div className="wrap beliefs">{a.beliefs.map((b) => <article key={b.title}><h2>{b.title}</h2><p className="muted">{b.text}</p></article>)}</div></section>
      <section className="section dark"><div className="wrap"><div className="head"><h2>{a.decideTitle}</h2><p className="lead">{a.decideLead}</p></div>
        <ol className="sieve">{a.decide.map((d) => <li key={d.q}><h3>{d.q}</h3><p className="muted">{d.a}</p></li>)}</ol></div></section>
      <section className="section red"><div className="wrap wont"><h2>{a.wontTitle}</h2><ul>{a.wont.map((w) => <li key={w}>{w}</li>)}</ul></div></section>
      <section className="section dark"><div className="wrap named"><div className="named-logo"><Logo lazy /></div><div><h2>{a.nameTitle}</h2><p className="lead">{a.nameText}</p></div></div></section>
      <Next locale={locale} title={a.nextTitle} text={a.nextText} ground="tone" />
    </>
  );
});
export { generateMetadata };
export default Page;
