"use client";
import { useEffect, useRef, useState } from "react";
import type { FlowDemoText } from "@/content/types";
import { Icon } from "./Icon";

type Fault = "pay" | "stock" | "ship";
type Outcome = "ok" | "bad" | "wait" | "skip";
const faults: Fault[] = ["pay", "stock", "ship"];

export function FlowDemo({ t }: { t: FlowDemoText }) {
  const [on, setOn] = useState<Record<Fault, boolean>>({ pay: false, stock: false, ship: false });
  const [done, setDone] = useState(0); // 0 not sent, 1..4 steps reached
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  useEffect(() => () => clearInterval(timer.current), []);

  const end = on.pay ? 2 : 4;
  const send = () => {
    clearInterval(timer.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setDone(end);
    setDone(1);
    let n = 1;
    timer.current = setInterval(() => { n += 1; setDone(n); if (n >= end) clearInterval(timer.current); }, 750);
  };
  const flip = (f: Fault) => { clearInterval(timer.current); setDone(0); setOn((o) => ({ ...o, [f]: !o[f] })); };
  const finished = done === end;

  const nodes: { name: string; text: string; state: Outcome }[] = t.nodes.map((name, i) => {
    const f = faults[i - 1];
    if (finished && i >= end) return { name, text: t.skipped, state: "skip" };
    if (i >= done) return { name, text: t.waiting, state: "wait" };
    if (!f) return { name, text: t.store, state: "ok" };
    return { name, text: on[f] ? t[f].bad : t[f].ok, state: on[f] ? "bad" : "ok" };
  });
  const result = !finished ? "" : on.pay ? t.results.pay : on.ship ? t.results.ship : t.results.ok;

  return (
    <div className="fd">
      <div className="fd-ctl"><p className="fd-order">{t.order}</p>
        <fieldset><legend>{t.tryTitle}</legend>{faults.map((f) => <label key={f} className="switch"><input type="checkbox" role="switch" checked={on[f]} onChange={() => flip(f)} /><i aria-hidden="true" /><span>{t.toggles[f]}</span></label>)}</fieldset>
        <button type="button" className="btn" onClick={send}>{finished ? t.again : t.run}</button></div>
      <div><ol className="fd-line" aria-live="polite">{nodes.map((n) => (
        <li key={n.name} className={n.state}><i aria-hidden="true"><Icon name={n.state === "ok" ? "check" : n.state === "bad" ? "alert" : n.state === "skip" ? "cross" : "wait"} /></i><div><h3>{n.name}</h3><p>{n.text}</p></div></li>))}</ol>
        <p className="fd-result" role="status">{result}</p></div>
    </div>
  );
}
