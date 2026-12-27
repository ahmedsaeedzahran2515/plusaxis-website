"use client";
import { useState } from "react";
import type { Content } from "@/content";
import { Icon } from "./Icon";

/** One order on the shop's screen and on the customer's phone. */
export function TwoScreens({ t }: { t: Content["home"]["demo"] }) {
  const [at, setAt] = useState(0);
  const now = t.steps[at] ?? t.steps[0];
  const last = at === t.steps.length - 1;
  return (
    <div className="two">
      <div className="shop">
        <h3>{t.shop}</h3>
        <div className="shop-order"><strong>{t.order}</strong><span>{t.item}</span></div>
        <ol>{t.steps.map((s, i) => <li key={s.shop} className={i < at ? "ok" : i === at ? "now" : ""} aria-current={i === at ? "step" : undefined}><i>{i <= at && <Icon name="check" />}</i>{s.shop}</li>)}</ol>
        <button type="button" className={last ? "btn quiet" : "btn"} onClick={() => setAt(last ? 0 : at + 1)}>{last ? t.again : now.action}</button>
      </div>
      <div className="two-axis" aria-hidden="true"><i key={at} /></div>
      <div className="cust">
        <h3>{t.phone}</h3>
        <div className="phone"><div className="screen">
          <div className="ph-top"><span>{t.order}</span><b aria-live="polite">{now.title}</b></div>
          <div className="ph-card"><b>{t.item}</b><span>{now.note}</span><i className="bar"><i style={{ width: `${(at + 1) * 25}%` }} /></i></div>
          <ul>{t.steps.map((s, i) => <li key={s.title} className={i <= at ? "ok" : ""}><span>{s.title}</span>{i <= at && <Icon name="check" />}</li>)}</ul>
        </div></div>
      </div>
    </div>
  );
}
