// Draws the icons and the share images from the supplied logo files. Run `npm run images` after changing a title or adding a page.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";
import { content, locales } from "../content/index.ts";

const root = new URL("..", import.meta.url).pathname;
const data = (f, type) => `data:${type};base64,${readFileSync(`${root}public/${f}`).toString("base64")}`;
const mark = data("brand/mark-on-dark.svg", "image/svg+xml"), logo = data("brand/logo-on-dark.svg", "image/svg+xml");
const font = (name, file, range) => `@font-face{font-family:${name};src:url(${data(`fonts/${file}.woff2`, "font/woff2")});font-weight:600 800;unicode-range:${range}}`;
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

const icon = async (size, pad, radius) => {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<body style="margin:0"><div style="width:${size}px;height:${size}px;border-radius:${radius}px;background:#111316;display:grid;place-items:center"><img src="${mark}" style="width:${size * (1 - pad * 2)}px"></div>`);
  return page.screenshot({ omitBackground: true });
};
const inner = readFileSync(`${root}public/brand/mark-on-dark.svg`, "utf8").replace(/^<svg[^>]*><title>.*?<\/title>|<\/svg>\s*$/g, "");
writeFileSync(`${root}public/icon.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#111316"/><svg x="7" y="17.5" width="50" height="29" viewBox="0 0 264 153">${inner}</svg></svg>\n`);
writeFileSync(`${root}public/icon-192.png`, await icon(192, 0.12, 42));
writeFileSync(`${root}public/icon-512.png`, await icon(512, 0.12, 112));
writeFileSync(`${root}public/icon-maskable-512.png`, await icon(512, 0.2, 0));
writeFileSync(`${root}public/apple-touch-icon.png`, await icon(180, 0.13, 0));
const png = await icon(32, 0.06, 7), head = Buffer.alloc(22);
head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4); head[6] = 32; head[7] = 32; head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
writeFileSync(`${root}public/favicon.ico`, Buffer.concat([head, png]));

await page.setViewportSize({ width: 1200, height: 630 });
for (const locale of locales) {
  const t = content[locale];
  const titles = { home: t.home.h1, services: t.servicesPage.h1, process: t.process.h1, demos: t.demos.h1, about: t.about.h1, start: t.startPage.h1, privacy: t.privacy.h1, ...Object.fromEntries(Object.entries(t.services).map(([k, s]) => [k, s.h1])) };
  mkdirSync(`${root}public/og/${locale}`, { recursive: true });
  for (const [key, title] of Object.entries(titles)) {
    const name = t.services[key]?.name ?? (key === "home" ? "" : t.common.links[key]);
    // Four layers on one axis, seen from the side, with the title on the open side.
    await page.setContent(`<html dir="${t.dir}" lang="${locale}"><style>${font("J", "jakarta", "U+0-2FF,U+2000-206F")}${font("A", "alexandria", "U+600-6FF")}
      body{margin:0;width:1200px;height:630px;background:#111316;color:#fff;font-family:J,A;position:relative;overflow:hidden}
      .l{position:absolute;inset-inline-start:72px;top:60px;width:330px} h1{position:absolute;inset-inline-start:72px;bottom:72px;width:700px;margin:0;font-weight:800;letter-spacing:${locale === "ar" ? 0 : "-.035em"};line-height:${locale === "ar" ? 1.35 : 1.08};font-size:${title.length > 46 ? 60 : title.length > 30 ? 70 : 82}px;text-wrap:balance}
      p{position:absolute;inset-inline-start:72px;top:170px;margin:0;font-weight:600;font-size:30px;color:#A9AEB9} svg{position:absolute;inset-inline-end:-40px;top:0}</style>
      <img class="l" src="${logo}"><p>${name}</p><h1>${title}</h1>
      <svg width="470" height="630" viewBox="0 0 470 630">${[["#E61E25", "#9B1419", 500], ["#1D2128", "#0B0C0E", 385], ["#272C35", "#1D2128", 270], ["#F3F4F5", "#AEB3BD", 155]].map(([a, b, y]) => `<path fill="#E61E25" d="M229 ${y - 112}h12v112h-12z"/><path fill="${b}" d="M25 ${y}v16l210 88 210-88v-16z"/><path fill="${a}" d="M235 ${y - 88}l210 88-210 88L25 ${y}z"/>`).join("")}<path fill="#E61E25" d="M229 ${155 - 90}h12v92h-12z"/></svg></html>`);
    await page.evaluate(() => document.fonts.ready);
    writeFileSync(`${root}public/og/${locale}/${key}.png`, await page.screenshot());
  }
}
await browser.close();
console.log("Icons and share images written.");
