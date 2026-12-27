import type { Content, ServiceKey } from "@/content";
import { Icon } from "./Icon";
type T = Content["home"]["art"];
type D = Content["home"]["demo"];

/** An order moving from review to delivery, one lane per stage. */
export function WebArt({ t, d }: { t: T; d: D }) {
  return (
    <div className="art-web" aria-hidden="true">
      <aside>{t.side.map((s, i) => <span key={s} className={i === 1 ? "on" : ""}>{s}</span>)}</aside>
      <div className="lanes">{t.stageNames.map((s, i) => { const o = t.board[i]; return (
        <div key={s} className={`lane${i === 1 ? " hot" : ""}`}><b>{s}</b><p><strong>{o?.id}</strong><span>{o?.item}</span></p></div>); })}
        <div className="detail"><div><b>{d.order}</b><span>{d.item}</span></div><div><span>{d.steps[2].shop}</span><em>{d.steps[2].action}</em></div></div></div>
    </div>
  );
}
export function PhoneArt({ t }: { t: T }) {
  return (
    <div className="phone" aria-hidden="true"><div className="screen">
      <div className="ph-top"><span>{t.phone.small}</span><b>{t.phone.big}</b></div>
      <div className="ph-card"><b>{t.phone.status}</b><span>{t.phone.note}</span><i className="bar"><i /></i></div>
      <ul>{t.phone.steps.map((s, i) => <li key={s.label} className={i < 2 ? "ok" : ""}><span>{s.label}</span><b className="ltr">{s.time}</b></li>)}</ul>
    </div></div>
  );
}
/** Four systems meeting at one point. */
export function NetArt({ t }: { t: T }) {
  const at = [[20, 24], [330, 24], [20, 236], [330, 236]] as const;
  const lines = ["M95 52H240V160", "M405 52H260V160", "M95 264H240V160", "M405 264H260V160"];
  return (
    <div className="net" aria-hidden="true"><svg viewBox="0 0 500 316">
      {lines.map((d) => <path key={d} d={d} className="wire" />)}</svg>
      <svg className="packets" viewBox="0 0 500 316">{lines.map((d, i) => <circle key={d} r="7" className={i % 2 ? "packet back" : "packet"} style={{ offsetPath: `path("${d}")`, animationDelay: `${-0.9 * i}s` }} />)}</svg>
      <svg viewBox="0 0 500 316">
      <rect className="hub" x="190" y="104" width="120" height="112" rx="24" /><image href="/brand/mark-on-dark.svg" x="212" y="138" width="76" height="44" />
      {at.map(([x, y], i) => <g key={i}><rect className="sys" x={x} y={y} width="150" height="56" rx="14" /><text x={x + 75} y={y + 29}>{t.net[i]}</text></g>)}
    </svg></div>
  );
}
export function KitArt({ t }: { t: T }) {
  const k = t.kit;
  return (
    <div className="kit" aria-hidden="true">
      <div className="k-type">{k.glyph}</div><div className="k-main">{k.confirm}</div><div className="k-line">{k.cancel}</div>
      <div className="k-search"><span>{k.search}</span><Icon name="search" /></div>
      <div className="k-err"><Icon name="alert" /><span>{k.error}</span></div>
      <div className="k-sw"><span>{k.alerts}</span><i><i /></i></div>
      <div className="k-colors"><i /><i /><i /><i /><i /></div>
    </div>
  );
}
export function ServiceArt({ of, t, d }: { of: ServiceKey; t: T; d: D }) {
  return of === "web" ? <WebArt t={t} d={d} /> : of === "mobile" ? <PhoneArt t={t} /> : of === "integration" ? <NetArt t={t} /> : <KitArt t={t} />;
}
