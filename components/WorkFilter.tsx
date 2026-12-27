"use client";
import { Children, useState, type ReactNode } from "react";
/** Shows the projects that use one service. Without JavaScript every project stays visible. */
export function WorkFilter({ label, all, count, options, tags, children }: { label: string; all: string; count: string; options: { key: string; name: string }[]; tags: string[][]; children: ReactNode }) {
  const [on, setOn] = useState("");
  const shown = tags.map((t) => !on || t.includes(on));
  return (
    <>
      <fieldset className="filter"><legend className="sr">{label}</legend>{[{ key: "", name: all }, ...options].map((o) => <label key={o.key}><input type="radio" name="service" checked={on === o.key} onChange={() => setOn(o.key)} /><span>{o.name}</span></label>)}
        <p className="muted" role="status">{count} {shown.filter(Boolean).length}</p></fieldset>
      <div className="work-grid">{Children.map(children, (c, i) => <div hidden={!shown[i]}>{c}</div>)}</div>
    </>
  );
}
