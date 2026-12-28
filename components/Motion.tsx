"use client";
import { useEffect } from "react";
/**
 * All scroll movement on the site. The page always scrolls at its natural speed.
 * [data-reveal] appears once. [data-p] gets --p, its progress from 0 to 1, which the styles turn into movement.
 * Without JavaScript, or when the visitor prefers less motion, everything is simply visible.
 */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("moving");
    const off = new AbortController(), on = { signal: off.signal, passive: true } as const;
    const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.remove("wait"); seen.unobserve(e.target); } }), { rootMargin: "0px 0px -8%" });
    document.querySelectorAll("[data-reveal]").forEach((e) => { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add("wait"); seen.observe(e); } });

    // Every part follows the scroll through the same two-step filter, so a mouse wheel's jumps become one even movement.
    // It is based on time, not on frames, and therefore looks the same on 60 Hz and 120 Hz screens.
    const parts = [...document.querySelectorAll<HTMLElement>("[data-p]")], live = new Map<HTMLElement, [number, number] | null>(), hero = document.querySelector<HTMLElement>(".reel");
    let asked = 0, last = 0;
    // A pinned part is measured against its own pin, not the window: the window grows when a phone hides its address bar.
    const progress = (e: HTMLElement) => { const r = e.getBoundingClientRect(), vh = innerHeight; const v = e.dataset.p === "view" ? (vh * 0.86 - r.top) / (r.height + vh * 0.4) : -r.top / Math.max(1, r.height - (e.firstElementChild as HTMLElement).offsetHeight); return Math.min(1, Math.max(0, v)); };
    const show = (e: HTMLElement, p: number) => {
      e.style.setProperty("--p", p.toFixed(5));
      if (e.dataset.steps) e.dataset.step = String(Math.min(Number(e.dataset.steps) - 1, Math.floor(p * Number(e.dataset.steps))));
      if (e === hero) e.dispatchEvent(new CustomEvent("reel", { detail: p }));
    };
    const measure = (t: number) => {
      const k = 1 - Math.exp(-(last ? Math.min(64, t - last) : 16) / 65); let busy = false;
      const past = !hero || hero.getBoundingClientRect().bottom < 90, now = [...live].map(([e, was]) => [e, was, progress(e)] as const);
      root.classList.toggle("past", past);
      for (const [e, was, to] of now) {
        let [a, b] = was ?? [to, to]; a += (to - a) * k; b += (a - b) * k;
        if (Math.abs(to - a) + Math.abs(to - b) < 0.0004) a = b = to; else busy = true;
        if (!was || b !== was[1]) show(e, b);
        live.set(e, [a, b]);
      }
      last = busy ? t : 0; asked = busy ? requestAnimationFrame(measure) : 0;
    };
    const ask = () => { asked ||= requestAnimationFrame(measure); };
    const near = new IntersectionObserver((es) => { es.forEach((x) => { const e = x.target as HTMLElement; if (!x.isIntersecting) { live.delete(e); show(e, progress(e)); } else if (!live.has(e)) live.set(e, null); }); ask(); }, { rootMargin: "25%" });
    parts.forEach((e) => near.observe(e));
    addEventListener("scroll", ask, on); addEventListener("resize", ask, on);

    // Keyboard: focusing a card in the pinned gallery scrolls the page to the point where that card is on screen.
    const rail = document.querySelector<HTMLElement>(".rail");
    rail?.addEventListener("focusin", (ev) => {
      const card = (ev.target as HTMLElement).closest<HTMLElement>(".rail-in > *"), track = card?.parentElement;
      if (!card || !track || getComputedStyle(track).position === "static" || !(ev.target as HTMLElement).matches(":focus-visible")) return;
      const c = card.getBoundingClientRect(); if (c.left >= 0 && c.right <= innerWidth) return;
      const t = track.getBoundingClientRect(), middle = c.left + c.width / 2 - t.left, along = root.dir === "rtl" ? t.width - middle : middle;
      const p = Math.min(1, Math.max(0, (along - innerWidth / 2) / (t.width - innerWidth))), r = rail.getBoundingClientRect();
      scrollTo({ top: scrollY + r.top + p * (r.height - innerHeight) });
    }, { signal: off.signal });
    ask();
    return () => { off.abort(); seen.disconnect(); near.disconnect(); cancelAnimationFrame(asked); root.classList.remove("moving", "past"); };
  }, []);
  return null;
}
