"use client";
import { useState } from "react";
import type { TrackDemoText } from "@/content/types";
import { Icon } from "./Icon";

const points = [[34, 44], [116, 92], [92, 176], [196, 200], [252, 262]] as const;
const legs = points.map((p, i) => (i ? `L${p[0]} ${p[1]}` : `M${p[0]} ${p[1]}`));

export function TrackDemo({ t }: { t: TrackDemoText }) {
  const [at, setAt] = useState(1);
  const [choice, setChoice] = useState(0);
  const last = points.length - 1, home = at === last, here = points[at] ?? points[0];
  return (
    <div className="td">
      <div className="phone td-phone"><div className="screen">
        <div className="td-map"><svg viewBox="0 0 286 300" role="img" aria-label={`${t.map}: ${t.stops[at]}`}>
          <path className="street" d="M-10 92H300M-10 200H300M92-10V310M196-10V310M-10 262H300M34-10V200" /><path className="road" d={legs.join("")} /><path className="gone" d={legs.slice(0, at + 1).join("")} />
          {points.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === last ? 10 : 6} className={i === last ? "goal" : i <= at ? "past" : "stop"} />)}
          <g className="van" style={{ transform: `translate(${here[0]}px, ${here[1]}px)` }}><circle r="17" /><path d="M-8-5h9v9h-9zM1-2h4l3 3v3H1z" /></g></svg></div>
        <div className="td-sheet" aria-live="polite"><span>{home ? t.greeting : t.late}</span><b>{home ? t.arrived : <>{(last - at) * 12} {t.minutes}</>}</b><p>{t.stopsLeft[last - at]}</p></div>
        <fieldset className="td-opts" disabled={home}><legend>{t.optionsTitle}</legend>{t.options.map((o, i) => <label key={o.label}><input type="radio" name="nobody" checked={choice === i} onChange={() => setChoice(i)} /><span>{o.label}</span></label>)}</fieldset>
        {!home && <p className="td-reply" aria-live="polite">{t.options[choice]?.reply}</p>}
      </div></div>
      <div className="td-ctl">
        <label htmlFor="courier">{t.slider}: <strong>{t.stops[at]}</strong></label>
        <input id="courier" type="range" min={0} max={last} step={1} value={at} aria-valuetext={t.stops[at]} style={{ "--done": `${(at / last) * 100}%` } as React.CSSProperties} onChange={(e) => setAt(Number(e.target.value))} />
        <ol>{t.stops.map((s, i) => <li key={s} className={i <= at ? "ok" : ""}>{i <= at ? <Icon name="check" /> : <i />}{s}</li>)}</ol>
        <button type="button" className="btn" onClick={() => setAt(home ? 0 : at + 1)}>{home ? t.restart : t.next}</button>
      </div>
    </div>
  );
}
