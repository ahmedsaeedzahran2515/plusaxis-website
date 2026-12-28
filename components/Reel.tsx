"use client";
import { useEffect, useRef, type ReactNode } from "react";
/**
 * Opening scene: a rendered sequence that follows the scroll. The first picture is in the page, the rest load after it.
 * Motion sends the progress in a "reel" event, so the pictures and the frame around them always move together.
 */
const sets = { wide: { frames: 95, w: 1440, h: 810 }, tall: { frames: 71, w: 810, h: 990 } };
const near = 10, anchor = 8; // pictures kept decoded: these around the visitor, and every eighth for a sudden jump
export function Reel({ lang, children }: { lang: string; children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current, box = c?.closest<HTMLElement>(".reel"), g = c?.getContext("2d", { alpha: false });
    const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!c || !g || !box || save || !("createImageBitmap" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const kind = matchMedia("(max-width: 760px)").matches ? "tall" : "wide", { frames, w, h } = sets[kind], end = frames - 1;
    const files: (Blob | undefined)[] = [], ready = new Map<number, ImageBitmap>(), working = new Set<number>();
    let at = 0, drawn = "", raf = 0, wait = 0, ended = false;
    c.width = w; c.height = h;

    /** Draws the exact position, mixing the two pictures around it. */
    const draw = () => {
      let lo = Math.floor(at), hi = Math.ceil(at);
      while (lo >= 0 && !ready.has(lo)) lo--;
      while (hi <= end && !ready.has(hi)) hi++;
      if (lo < 0 && hi > end) return;
      if (lo < 0) lo = hi; if (hi > end) hi = lo;
      let mix = hi === lo ? 0 : (at - lo) / (hi - lo); if (hi - lo > 2) mix = Math.round(mix); // too far apart to mix
      const key = `${lo} ${hi} ${mix.toFixed(2)}`; if (key === drawn) return;
      drawn = key; const a = ready.get(lo), b = ready.get(hi); if (!a || !b) return;
      if (mix < 1) g.drawImage(a, 0, 0, w, h);
      if (mix > 0) { g.globalAlpha = mix; g.drawImage(b, 0, 0, w, h); g.globalAlpha = 1; }
      c.classList.add("on");
    };
    /** Decodes away from the page's own thread what is about to be needed, and frees what is far. */
    const prepare = () => {
      const wanted = (i: number) => i % anchor === 0 || i === end || Math.abs(i - at) <= near;
      for (const [i, p] of ready) if (!wanted(i)) { p.close(); ready.delete(i); }
      const next = files.map((_, i) => i).filter((i) => files[i] && !ready.has(i) && !working.has(i) && wanted(i)).sort((a, b) => Math.abs(a - at) - Math.abs(b - at));
      for (const i of next.slice(0, 4 - working.size)) {
        const file = files[i]; if (!file) continue;
        working.add(i);
        createImageBitmap(file).then((p) => { if (ended) p.close(); else { ready.set(i, p); draw(); } }, () => { files[i] = undefined; }).finally(() => { working.delete(i); if (!ended) prepare(); });
      }
    };
    // When the movement stops between two pictures, glide to the closer one so the still image is sharp.
    const settle = () => { const to = Math.round(at); at += (to - at) * 0.2; if (Math.abs(to - at) < 0.02) at = to; draw(); raf = at === to ? 0 : requestAnimationFrame(settle); };
    const move = (p: number) => { cancelAnimationFrame(raf); clearTimeout(wait); at = Math.min(1, p / 0.82) * end; draw(); prepare(); wait = window.setTimeout(() => { raf = requestAnimationFrame(settle); }, 80); };

    // Every eighth picture first, then the ones between, so an early scroll already moves.
    const order = [...new Set([8, 4, 2, 1].flatMap((step) => Array.from({ length: Math.ceil(frames / step) }, (_, i) => i * step)))];
    const load = async () => { for (let i = order.shift(); i !== undefined && !ended; i = order.shift()) { try { const r = await fetch(`/hero/${kind}-${lang}/${String(i).padStart(2, "0")}.webp`); if (r.ok) { files[i] = await r.blob(); prepare(); } } catch { /* the nearest picture stands in */ } } };
    let begun = false; const begin = () => { if (begun) return; begun = true; for (let k = 0; k < 6; k++) void load(); };
    const off = new AbortController(), o = { signal: off.signal, passive: true, once: true } as const;
    for (const e of ["scroll", "pointermove", "touchstart", "keydown"]) addEventListener(e, begin, o);
    box.addEventListener("reel", (e) => move((e as CustomEvent<number>).detail), { signal: off.signal });
    if (scrollY > 0) begin(); const later = setTimeout(begin, 3500);
    return () => { ended = true; off.abort(); clearTimeout(later); clearTimeout(wait); cancelAnimationFrame(raf); ready.forEach((p) => p.close()); ready.clear(); };
  }, [lang]);
  return <div className="reel-art">{children}<canvas ref={canvas} aria-hidden="true" /></div>;
}
