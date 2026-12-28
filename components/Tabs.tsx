"use client";
import { Children, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
/** Situations on one side, the matching solution on the other. Arrow keys move between them. */
export function Tabs({ label, names, children }: { label: string; names: string[]; children: ReactNode }) {
  const [on, setOn] = useState(0), id = useId(), list = useRef<HTMLDivElement>(null);
  const key = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1, Home: -on, End: names.length - 1 - on }[e.key]; if (step === undefined) return;
    e.preventDefault(); const n = (on + step + names.length) % names.length; setOn(n); (list.current?.children[n] as HTMLElement | undefined)?.focus();
  };
  return (
    <div className="tabs">
      <div ref={list} role="tablist" aria-label={label} aria-orientation="vertical" onKeyDown={key}>{names.map((n, i) => <button key={n} type="button" role="tab" id={`${id}t${i}`} aria-controls={`${id}p${i}`} aria-selected={on === i} tabIndex={on === i ? 0 : -1} onClick={() => setOn(i)}>{n}</button>)}</div>
      <div className="tab-panels">{Children.map(children, (c, i) => <div role="tabpanel" id={`${id}p${i}`} aria-labelledby={`${id}t${i}`} className={on === i ? "on" : undefined} inert={on !== i}>{c}</div>)}</div>
    </div>
  );
}
