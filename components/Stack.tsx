"use client";
import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Icon } from "./Icon";

export interface StackText {
  label: string; hint: string; turnLeft: string; turnRight: string;
  layers: { name: string; say: string; carries: string[] }[];
}
const MIN = 16, MAX = 74, START = 40;

/** The signature: one product, four layers, one axis. Faces are server-rendered and passed in. */
export function Stack({ text, faces, rtl }: { text: StackText; faces: ReactNode[]; rtl: boolean }) {
  const [picked, setPicked] = useState(-1);
  const [angle, setAngle] = useState(START);
  const drag = useRef<{ x: number; from: number; moved: number; layer: number } | null>(null);
  const side = rtl ? 1 : -1;
  const turn = (to: number) => setAngle(Math.max(MIN, Math.min(MAX, to)));
  const toggle = (i: number) => setPicked((p) => (p === i ? -1 : i));

  const down = (e: PointerEvent<HTMLDivElement>) => {
    const target = e.target as Element;
    if (target.closest("button")) return;
    const el = target.closest<HTMLElement>("[data-layer]");
    drag.current = { x: e.clientX, from: angle, moved: 0, layer: el ? Number(el.dataset.layer) : -1 };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const by = e.clientX - d.x;
    d.moved = Math.max(d.moved, Math.abs(by));
    turn(d.from - by * 0.22 * side);
  };
  const up = () => {
    const d = drag.current;
    if (d && d.moved < 5 && d.layer >= 0) toggle(d.layer);
    drag.current = null;
  };
  const current = text.layers[picked];

  return (
    <div className="product" role="group" aria-label={text.label}>
      <div className="scene" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => (drag.current = null)}>
        <div className={picked < 0 ? "space" : "space picked"} style={{ "--angle": angle } as React.CSSProperties}>
          <div className="stack" aria-hidden="true">
            {[3, 2, 1, 0].map((i) => (
              <div key={i} data-layer={i} className={`layer l${i}${picked > i ? " ghost" : picked >= 0 && picked < i ? " rest" : ""}`}>
                {[4, 3, 2, 1].map((s) => <div key={s} className="slice" style={{ "--d": s } as React.CSSProperties} />)}
                <div className="face" dir={rtl ? "rtl" : "ltr"}>{faces[i]}</div>
                <div className="frame" />
                <div className="socket" />
                <div className="rod" /><div className="rod b" /><div className="rod c" />
              </div>
            ))}
          </div>
          <div className="tags">
            {text.layers.map((l, i) => (
              <button key={l.name} type="button" className={`tag l${i}`} aria-pressed={picked === i} onClick={() => toggle(i)}>{l.name}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="product-foot">
        <div className="say" aria-live="polite">
          {current ? (<><h2>{current.name}</h2><p>{current.say}</p><ul>{current.carries.map((c) => <li key={c}>{c}</li>)}</ul></>) : <p>{text.hint}</p>}
        </div>
        <div className="turns">
          <button type="button" aria-label={text.turnLeft} title={text.turnLeft} onClick={() => turn(angle + 14 * side)}><Icon name="left" /></button>
          <button type="button" aria-label={text.turnRight} title={text.turnRight} onClick={() => turn(angle - 14 * side)}><Icon name="right" /></button>
        </div>
      </div>
      {/* The same story in plain text, for people who cannot see the drawing and for search engines. */}
      <div className="sr"><p>{text.label}</p><ol>{text.layers.map((l) => <li key={l.name}>{l.name}: {l.say} {l.carries.join(rtl ? "، " : ", ")}.</li>)}</ol></div>
    </div>
  );
}
