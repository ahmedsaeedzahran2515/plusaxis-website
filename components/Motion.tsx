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

    const parts = [...document.querySelectorAll<HTMLElement>("[data-p]")], live = new Set<HTMLElement>(), hero = document.querySelector<HTMLElement>(".reel");
    let asked = 0;
    const measure = () => {
      asked = 0;
      const vh = innerHeight, past = !hero || hero.getBoundingClientRect().bottom < 90;
      const now = [...live].map((e) => { const r = e.getBoundingClientRect(); return [e, e.dataset.p === "view" ? (vh * 0.86 - r.top) / (r.height + vh * 0.4) : -r.top / Math.max(1, r.height - vh)] as const; });
      root.classList.toggle("past", past);
      for (const [e, v] of now) {
        const p = Math.min(1, Math.max(0, v)); e.style.setProperty("--p", p.toFixed(4));
        if (e.dataset.steps) e.dataset.step = String(Math.min(Number(e.dataset.steps) - 1, Math.floor(p * Number(e.dataset.steps))));
      }
    };
    const ask = () => { asked ||= requestAnimationFrame(measure); };
    const near = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? live.add(e.target as HTMLElement) : live.delete(e.target as HTMLElement))); ask(); }, { rootMargin: "25%" });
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
