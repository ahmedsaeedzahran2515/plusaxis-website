import type { Content } from "@/content";

/** Every face tells the same story: order 2048, and the axis passes through it. */
export function stackFaces(t: Content["home"]["stack"], rtl: boolean) {
  const x = (at: number, w = 0) => (rtl ? 400 - at - w : at);
  const box = (at: number, y: number, label: string) => (<g key={label}><rect x={x(at, 124)} y={y} width="124" height="50" rx="12" /><text x={x(at, 124) + 62} y={y + 25}>{label}</text></g>);
  const s = rtl ? -1 : 1;
  return [
    <div className="f-ui" key="ui" style={{ height: "100%" }}>
      <aside><b>{t.ui.app}</b>{t.ui.menu.map((m, i) => <span key={m} className={i === 0 ? "on" : ""}>{m}</span>)}</aside>
      <section><header>{t.ui.orders}<i>{t.ui.action}</i></header>
        <ul>{t.ui.rows.map((r, i) => <li key={r.id} className={i === 2 ? "on" : ""}>{r.id}<span>{r.who}</span><em>{r.state}</em></li>)}</ul></section>
    </div>,
    <div className="f-logic" key="logic" style={{ height: "100%" }}>
      <svg viewBox="0 0 400 280" direction={rtl ? "rtl" : "ltr"}>
        <path className="w" d={`M${x(140)} 47H${x(260)}M${x(324)} 72V140H${x(262)}M${x(78)} 72V206`} />
        <path className="w hotw" d={`M200 170V231H${x(262)}`} />
        <text className="y" x={x(200)} y="34">{t.logic.yes}</text><text className="y" x={x(324) + 20 * s} y="104">{t.logic.yes}</text><text className="y" x={x(78) + 18 * s} y="104">{t.logic.no}</text>
        {box(16, 22, t.logic.paid)}{box(262, 22, t.logic.stock)}{box(16, 206, t.logic.ask)}{box(262, 206, t.logic.pack)}
        <rect className="hot" x="132" y="110" width="136" height="82" rx="14" /><text x="200" y="174">{t.logic.reserve}</text>
      </svg>
    </div>,
    <div className="f-data" key="data">
      <div className="hd">{t.data.cols.map((c) => <span key={c}>{c}</span>)}</div>
      {t.data.rows.map((r, i) => <div key={r[0]} className={i === 2 ? "on" : ""}>{r.map((c, j) => <span key={j}>{c}</span>)}</div>)}
    </div>,
    <div className="f-ops" key="ops" style={{ height: "100%" }}>
      {t.ops.map((o, i) => <div key={o.name} className={i === 2 ? "mid" : ""}><b>{o.name}</b><span>{o.state}</span></div>)}
    </div>,
  ];
}
