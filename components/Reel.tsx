"use client";
import { useEffect, useRef, type ReactNode } from "react";
/** Opening scene: a rendered sequence that follows the scroll. The first picture is in the page, the rest load after it. */
const sets = { wide: { frames: 48, w: 1440, h: 810 }, tall: { frames: 36, w: 810, h: 990 } };
export function Reel({ lang, children }: { lang: string; children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current, box = c?.closest<HTMLElement>(".reel"), g = c?.getContext("2d", { alpha: false });
    const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!c || !g || !box || save || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const kind = matchMedia("(max-width: 760px)").matches ? "tall" : "wide", { frames, w, h } = sets[kind];
    const pics: (HTMLImageElement | undefined)[] = []; let at = 0, drawn = -1, raf = 0, ended = false;
    c.width = w; c.height = h;
    const target = () => { const r = box.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight) / 0.82)) * (frames - 1); };
    const nearest = (i: number) => { for (let d = 0; d < frames; d++) { if (pics[i - d]) return i - d; if (pics[i + d]) return i + d; } return -1; };
    const tick = () => {
      raf = 0; const to = target(); at += (to - at) * 0.22; if (Math.abs(to - at) < 0.05) at = to;
      const i = nearest(Math.round(at)), p = pics[i];
      if (p && i !== drawn) { g.drawImage(p, 0, 0, w, h); drawn = i; c.classList.add("on"); }
      if (at !== to) raf = requestAnimationFrame(tick);
    };
    const go = () => { raf ||= requestAnimationFrame(tick); };
    // Every eighth picture first, then the ones between, so an early scroll already moves.
    const order = [8, 4, 2, 1].flatMap((step) => Array.from({ length: Math.ceil(frames / step) }, (_, i) => i * step)).filter((x, i, a) => a.indexOf(x) === i).concat(frames - 1);
    const load = async () => { for (let i = order.shift(); i !== undefined && !ended; i = order.shift()) { const p = new Image(); p.src = `/reel/${kind}-${lang}/${String(i).padStart(2, "0")}.webp`; try { await p.decode(); pics[i] = p; go(); } catch { /* the nearest picture stands in */ } } };
    let begun = false; const begin = () => { if (begun) return; begun = true; for (let k = 0; k < 4; k++) void load(); };
    const off = new AbortController(), o = { signal: off.signal, passive: true, once: true } as const;
    for (const e of ["scroll", "pointermove", "touchstart", "keydown"]) addEventListener(e, begin, o);
    if (scrollY > 0) begin(); const wait = setTimeout(begin, 3500);
    addEventListener("scroll", go, { signal: off.signal, passive: true });
    return () => { ended = true; off.abort(); clearTimeout(wait); cancelAnimationFrame(raf); };
  }, [lang]);
  return <div className="reel-art">{children}<canvas ref={canvas} aria-hidden="true" /></div>;
}
