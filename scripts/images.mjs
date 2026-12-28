// Draws the icons and the share images from the supplied logo files. Run `npm run images` after changing a title or adding a page.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { content, locales } from "../content/index.ts";
import { allPages } from "../lib/pages.ts";
import { projects } from "../lib/projects.ts";

const root = new URL("..", import.meta.url).pathname;
const data = (f, type) => `data:${type};base64,${readFileSync(`${root}public/${f}`).toString("base64")}`;
const mark = data("brand/mark-on-dark.svg", "image/svg+xml"), logo = data("brand/logo-on-light.svg", "image/svg+xml");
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
// Share images: the logo and title on white, with a product screen where the page has one.
const cover = { "service-web": "property", "service-mobile": "delivery", "service-custom": "clinic", "service-store": "store", "service-integration": "store", "service-design": "clinic", home: "property", work: "store" };
for (const locale of locales) {
  rmSync(`${root}public/og/${locale}`, { recursive: true, force: true });
  mkdirSync(`${root}public/og/${locale}`, { recursive: true });
  for (const p of allPages(locale)) {
    const project = p.kind === "project" ? p.project : projects.find((x) => x.slug.startsWith(cover[p.id] ?? "-"));
    const shot = project?.images[locale].find((x) => x.type === (p.id === "service-mobile" ? "phone" : "screen")) ?? project?.images[locale][0];
    const type = shot && (shot.src.endsWith("webp") ? "image/webp" : shot.src.endsWith("png") ? "image/png" : "image/jpeg"), phone = shot?.type === "phone";
    const size = (shot ? [52, 45, 39] : [72, 62, 54])[p.h1.length > 58 ? 2 : p.h1.length > 34 ? 1 : 0], dir = content[locale].dir;
    await page.setContent(`<html dir="${dir}" lang="${locale}"><style>${font("J", "jakarta", "U+0-2FF,U+2000-206F")}${font("A", "alexandria", "U+600-6FF")}
      *{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#fff;color:#111316;font-family:J,A;display:grid;grid-template-columns:${shot ? "600px minmax(0,1fr)" : "minmax(0,1fr)"};overflow:hidden}
      main{padding:60px 0 60px 64px;display:flex;flex-direction:column;justify-content:space-between}[dir=rtl] main{padding:60px 64px 60px 0}img.l{width:290px;align-self:flex-start}
      h1{margin:0;max-width:${shot ? 510 : 980}px;font-weight:800;letter-spacing:${locale === "ar" ? 0 : "-.03em"};line-height:${locale === "ar" ? 1.4 : 1.14};font-size:${size}px;text-wrap:balance}i{display:block;width:88px;height:10px;background:#E61E25;margin-bottom:28px}
      p{margin:0;font-weight:600;font-size:25px;color:#555B66;min-height:36px}aside{background:${project?.tint};position:relative;overflow:hidden}aside img{position:absolute;box-shadow:0 20px 50px #0003;${phone ? "width:300px;top:70px;left:150px;border-radius:32px" : `width:900px;top:90px;${dir === "rtl" ? "right" : "left"}:60px;border-radius:16px`}}</style>
      <main><img class="l" src="${logo}"><div><i></i><h1>${p.h1}</h1></div><p>${p.kind === "project" && project?.kind === "concept" ? content[locale].common.concept : content[locale].common.links[{ service: "services", project: "work", article: "blog" }[p.kind] ?? "home"] ?? ""}</p></main>${shot ? `<aside><img src="${data(shot.src.slice(1), type)}"></aside>` : ""}</html>`.replace(/<p>(الرئيسية|Home)<\/p>/, "<p></p>"));
    await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
    writeFileSync(`${root}public/og/${locale}/${p.id}.png`, await sharp(await page.screenshot()).png({ palette: true, quality: 90 }).toBuffer());
  }
}
await browser.close();
// Half-size copies of project pictures, for phones and cards.
for (const src of new Set(projects.flatMap((p) => locales.flatMap((l) => p.images[l].filter((s) => !s.small).map((s) => s.src))))) {
  const file = `${root}public${src}`, { width } = await sharp(file).metadata();
  await sharp(file).resize(Math.round(width / 2)).webp({ quality: 80 }).toFile(file.replace(/\.\w+$/, "-small.webp"));
}
console.log("Icons, share images and small pictures written.");
