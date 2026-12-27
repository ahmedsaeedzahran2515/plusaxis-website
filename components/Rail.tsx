"use client";
import { useId, useRef, useState } from "react";
import { Icon } from "./Icon";
interface Step { name: string; summary: string; get: string[]; need: string[]; decision: string }

export function Rail({ steps, text, rtl }: { steps: Step[]; text: { title: string; get: string; need: string; decision: string }; rtl: boolean }) {
  const [at, setAt] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const id = useId();
  const go = (i: number) => { const n = (i + steps.length) % steps.length; setAt(n); (list.current?.children[n] as HTMLElement | undefined)?.focus(); };
  return (
    <>
      <div className="rail" role="tablist" aria-label={text.title} ref={list} style={{ "--at": at } as React.CSSProperties}
        onKeyDown={(e) => { const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (s) { e.preventDefault(); go(at + (rtl ? -s : s)); } else if (e.key === "Home") { e.preventDefault(); go(0); } else if (e.key === "End") { e.preventDefault(); go(steps.length - 1); } }}>
        {steps.map((s, i) => (
          <button key={s.name} type="button" role="tab" id={`${id}t${i}`} aria-controls={`${id}p${i}`} aria-selected={i === at} tabIndex={i === at ? 0 : -1} className={i < at ? "done" : ""} onClick={() => setAt(i)}>
            <i><Icon name={i < at ? "check" : "plus"} /></i>{s.name}
          </button>
        ))}
      </div>
      {steps.map((s, i) => (
        <div key={s.name} className="panel" role="tabpanel" id={`${id}p${i}`} aria-labelledby={`${id}t${i}`} hidden={i !== at} tabIndex={0}>
          <p className="panel-say">{s.summary}</p>
          <div><h3>{text.get}</h3><ul>{s.get.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div><h3>{text.need}</h3><ul>{s.need.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <p className="panel-dec"><span>{text.decision}</span><strong>{s.decision}</strong></p>
        </div>
      ))}
    </>
  );
}
