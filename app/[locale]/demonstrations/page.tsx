import { FlowDemo } from "@/components/FlowDemo";
import { OrdersDemo } from "@/components/OrdersDemo";
import { Crumbs, Next } from "@/components/Shell";
import { TrackDemo } from "@/components/TrackDemo";
import { definePage } from "@/lib/page";
import "@/styles/art.css";
import "@/styles/demos.css";

const ids = ["orders", "tracking", "flow"] as const;
const grounds = ["light", "dark", "tone"] as const;

const { generateMetadata, Page } = definePage("demos", (t, locale) => {
  const d = t.demos;
  const live = [<OrdersDemo key="o" t={d.orders} />, <TrackDemo key="t" t={d.track} />, <FlowDemo key="f" t={d.flow} />];
  return (
    <>
      <section className="dark"><Crumbs locale={locale} page="demos" /><div className="wrap d-hero"><h1>{d.h1}</h1><div><p className="lead">{d.lead}</p><p className="muted d-note">{d.notice}</p></div>
        <nav aria-label={t.common.links.demos}><ul>{d.items.map((x, i) => <li key={x.name}><a href={`#${ids[i]}`}>{x.name}</a></li>)}</ul></nav></div></section>
      {d.items.map((x, i) => (
        <section key={x.name} id={ids[i]} className={`section ${grounds[i]} demo d-${ids[i]}`}><div className="wrap">
          <div className="demo-text"><p className="chip-note">{t.common.concept}</p><h2>{x.title}</h2><p className="lead">{x.text}</p><p className="demo-try">{x.tryIt}</p></div>{live[i]}</div></section>))}
      <Next locale={locale} title={d.nextTitle} text={d.nextText} />
    </>
  );
});
export { generateMetadata };
export default Page;
