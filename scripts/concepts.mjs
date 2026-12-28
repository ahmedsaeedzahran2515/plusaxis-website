// Draws the concept projects' screens into public/work. Run `npm run concepts` after changing a file in scripts/concepts.
// These are drawings made by PlusAxis, not client work. Real projects use real screenshots instead: see README.
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { base } from "./concepts/kit.mjs";
const root = new URL("..", import.meta.url).pathname, only = process.argv[2];
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
await Promise.all(["store", "clinic", "property", "delivery"].filter((x) => !only || x === only).map(async (slug) => {
  const draw = (await import(`./concepts/${slug}.mjs`)).default, dir = `${root}public/work/${slug}-concept`;
  mkdirSync(dir, { recursive: true });
  for (const locale of ["en", "ar"]) {
    const { css, screens } = draw((en, ar) => (locale === "ar" ? ar : en));
    for (const [name, html] of Object.entries(screens)) {
      const phone = name.startsWith("mobile"), page = await browser.newPage({ viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: phone ? 2 : 1 });
      await page.setContent(`<!doctype html><html lang="${locale}" dir="${locale === "ar" ? "rtl" : "ltr"}"><style>${base}${css}</style><body>${html}</body></html>`);
      await page.evaluate(() => document.fonts.ready);
      const shot = sharp(await page.screenshot()), full = phone ? 780 : 1440;
      await shot.clone().resize(full).webp({ quality: 82 }).toFile(`${dir}/${name}-${locale}.webp`);
      await shot.clone().resize(full / 2).webp({ quality: 80 }).toFile(`${dir}/${name}-${locale}-small.webp`);
      await page.close();
    }
  }
}));
await browser.close();
