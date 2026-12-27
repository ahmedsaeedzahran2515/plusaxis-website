"use client";
import { useMemo, useState } from "react";
import type { OrderDemoText } from "@/content/types";
import { Icon } from "./Icon";

type Item = "lamp" | "shelf" | "rug";
interface Order { id: string; who: number; item: Item; qty: number; stage: number }
const startOrders: Order[] = [
  { id: "2051", who: 5, item: "shelf", qty: 1, stage: 0 }, { id: "2050", who: 2, item: "lamp", qty: 1, stage: 0 }, { id: "2049", who: 1, item: "rug", qty: 1, stage: 1 },
  { id: "2048", who: 0, item: "lamp", qty: 2, stage: 0 }, { id: "2047", who: 3, item: "shelf", qty: 2, stage: 2 }, { id: "2046", who: 4, item: "rug", qty: 1, stage: 3 },
];
const startStock: Record<Item, number> = { lamp: 4, shelf: 0, rug: 6 };

export function OrdersDemo({ t }: { t: OrderDemoText }) {
  const [orders, setOrders] = useState(startOrders);
  const [stock, setStock] = useState(startStock);
  const [filter, setFilter] = useState(-1);
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState("2048");
  const [log, setLog] = useState("");

  const shown = useMemo(() => { const q = query.trim().toLowerCase(); return orders.filter((o) => (filter < 0 || o.stage === filter) && (!q || o.id.includes(q) || (t.people[o.who] ?? "").toLowerCase().includes(q))); }, [orders, filter, query, t]);
  const order = orders.find((o) => o.id === openId);
  const blocked = order?.stage === 0 && stock[order.item] < order.qty;

  const advance = () => {
    if (!order || blocked || order.stage > 2) return;
    if (order.stage === 0) setStock((s) => ({ ...s, [order.item]: s[order.item] - order.qty }));
    setOrders((all) => all.map((o) => (o.id === order.id ? { ...o, stage: o.stage + 1 } : o)));
    setLog(t.log.moved.replace("{id}", order.id).replace("{stage}", t.stages[order.stage + 1] ?? ""));
  };
  const restock = () => { if (order) { setStock((s) => ({ ...s, [order.item]: s[order.item] + 5 })); setLog(t.log.restocked); } };
  const reset = () => { setOrders(startOrders); setStock(startStock); setFilter(-1); setQuery(""); setOpenId("2048"); setLog(""); };

  return (
    <div className="od">
      <div className="od-list">
        <div className="od-head"><h3>{t.title}</h3><label className="od-search"><span className="sr">{t.search}</span><Icon name="search" /><input type="search" value={query} placeholder={t.search} onChange={(e) => setQuery(e.target.value)} /></label></div>
        <div className="od-tabs" role="group" aria-label={t.stageLabel}>{[t.all, ...t.stages].map((s, i) => <button key={s} type="button" aria-pressed={filter === i - 1} onClick={() => setFilter(i - 1)}>{s} <span>{i === 0 ? orders.length : orders.filter((o) => o.stage === i - 1).length}</span></button>)}</div>
        <ul>{shown.map((o) => (
          <li key={o.id}><button type="button" aria-pressed={o.id === openId} onClick={() => { setOpenId(o.id); setLog(""); }}>
            <strong>{o.id}</strong><span>{t.people[o.who]}</span><span className="od-item">{t.items[o.item]} × {o.qty}</span><em className={`st${o.stage}`}>{t.stages[o.stage]}</em></button></li>))}
          {shown.length === 0 && <li className="od-none">{t.none}</li>}</ul>
      </div>
      <div className="od-side">
        {order ? (<>
          <h3>{t.order} {order.id}</h3>
          <ol className="od-axis" aria-label={t.stageLabel}>{t.stages.map((s, i) => <li key={s} className={i < order.stage ? "ok" : i === order.stage ? "now" : ""} aria-current={i === order.stage ? "step" : undefined}><i aria-hidden="true" />{s}</li>)}</ol>
          <dl><div><dt>{t.customer}</dt><dd>{t.people[order.who]}</dd></div><div><dt>{t.item}</dt><dd>{t.items[order.item]}</dd></div><div><dt>{t.qty}</dt><dd>{order.qty}</dd></div><div><dt>{t.stock}</dt><dd>{stock[order.item]}</dd></div></dl>
          {blocked ? (<><p className="alert"><Icon name="alert" />{t.blocked}</p><button type="button" className="btn od-go" onClick={restock}>{t.restock}</button></>)
            : order.stage < 3 ? <button type="button" className="btn od-go" onClick={advance}>{t.actions[order.stage]}</button> : <p className="done"><Icon name="check" />{t.done}</p>}
          <p className="od-log" aria-live="polite">{log}</p>
        </>) : <p>{t.pick}</p>}
        <button type="button" className="link od-reset" onClick={reset}>{t.reset}</button>
      </div>
    </div>
  );
}
