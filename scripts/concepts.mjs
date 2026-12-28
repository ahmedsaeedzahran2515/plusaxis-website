// Draws the concept projects' screens into public/work. Run `npm run concepts` after changing a file in scripts/concepts.
// These are drawings made by PlusAxis, not client work. Real projects use real screenshots instead: see README.
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { base } from "./concepts/kit.mjs";
const root = new URL("..", import.meta.url).pathname, only = process.argv[2];
/** Runs in the page: turns the finished screen into a grey sketch with the same layout. */
function wire() {
  const all = [...document.body.querySelectorAll("*")], drawn = new Set();
  for (const s of document.querySelectorAll("svg")) { const r = s.getBoundingClientRect(), big = r.width > 60, p = document.createElement("div"); p.dataset.w = "";
    p.style.cssText = `width:${s.getAttribute("width")?.endsWith("%") ? "100%" : r.width + "px"};height:${r.height}px;flex:none;border-radius:${big ? 10 : 6}px;border:2px solid #b4bbc5;background:${big ? "linear-gradient(to top right,#0000 calc(50% - 1px),#c6ccd4 50%,#0000 calc(50% + 1px)),linear-gradient(to bottom right,#0000 calc(50% - 1px),#c6ccd4 50%,#0000 calc(50% + 1px)),#f2f4f6" : "#fff"}`; s.replaceWith(p); drawn.add(p); }
  for (const e of all) { if (!e.isConnected || e.closest("svg")) continue; const c = getComputedStyle(e), bg = c.backgroundColor, solid = (bg !== "rgba(0, 0, 0, 0)" && bg !== "rgb(255, 255, 255)") || c.backgroundImage !== "none", r = e.getBoundingClientRect(), button = solid && r.height < 64 && r.width < 420;
    e.style.setProperty("background", solid ? (button ? "#cfd5dd" : "#f4f6f8") : bg === "rgb(255, 255, 255)" ? "#fff" : "transparent", "important"); e.style.borderColor = "#c3c9d2"; e.style.boxShadow = "none"; e.style.color = "#0000"; if (solid && !button && r.width < 1300) e.style.outline = "2px solid #c3c9d2"; }
  const walk = document.createTreeWalker(document.body, 4), texts = []; while (walk.nextNode()) if (walk.currentNode.data.trim() && walk.currentNode.parentElement.tagName !== "STYLE") texts.push(walk.currentNode);
  for (const t of texts) { const s = document.createElement("span"), size = parseFloat(getComputedStyle(t.parentElement).fontSize); t.replaceWith(s); s.append(t); s.style.cssText = `color:#0000;border-radius:4px;box-decoration-break:clone;-webkit-box-decoration-break:clone;background:linear-gradient(#0000 28%,${size > 20 ? "#9aa3af" : "#c9cfd7"} 28% 72%,#0000 72%)`; }
  document.body.style.background = "#fff";
}
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
await Promise.all(["store", "clinic", "property", "delivery", "restaurant", "learning", "finance", "warehouse"].filter((x) => !only || x === only).map(async (slug) => {
  const draw = (await import(`./concepts/${slug}.mjs`)).default, dir = `${root}public/work/${slug}-concept`;
  mkdirSync(dir, { recursive: true });
  for (const locale of ["en", "ar"]) {
    const { css, screens } = draw((en, ar) => (locale === "ar" ? ar : en));
    for (const [name, html] of Object.entries(screens)) {
      const phone = name.startsWith("mobile"), page = await browser.newPage({ viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: phone ? 2 : 1 });
      await page.setContent(`<!doctype html><html lang="${locale}" dir="${locale === "ar" ? "rtl" : "ltr"}"><style>${base}${css}</style><body>${html}</body></html>`);
      await page.evaluate(() => document.fonts.ready);
      const save = async (name) => {
      const shot = sharp(await page.screenshot()), full = phone ? 780 : 1440;
      await shot.clone().resize(full).webp({ quality: 82 }).toFile(`${dir}/${name}-${locale}.webp`);
      await shot.clone().resize(full / 2).webp({ quality: 80 }).toFile(`${dir}/${name}-${locale}-small.webp`);
      };
      await save(name);
      // The same screen as a wireframe, used to show how a screen develops.
      if (name === "main") { await page.evaluate(wire); await save("wire"); }
      await page.close();
    }
  }
}));
await browser.close();
