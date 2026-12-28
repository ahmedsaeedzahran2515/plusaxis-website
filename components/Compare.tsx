"use client";
import { useState, type CSSProperties, type ReactNode } from "react";
/** Two pictures of the same screen with a movable divider. */
export function Compare({ before, after, label, names }: { before: ReactNode; after: ReactNode; label: string; names: [string, string] }) {
  const [x, setX] = useState(50);
  return (
    <div className="compare" style={{ "--x": `${x}%` } as CSSProperties}>{after}<div className="compare-top">{before}</div>
      <span className="compare-a">{names[0]}</span><span className="compare-b">{names[1]}</span><i aria-hidden="true" />
      <input type="range" min={0} max={100} value={x} dir="ltr" aria-label={label} onChange={(e) => setX(Number(e.target.value))} /></div>
  );
}
