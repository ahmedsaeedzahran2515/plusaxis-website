// Turns the pictures from scenes.py into the files the site uses. node scripts/scenes/pack.mjs <folder with the PNG files>
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import sharp from "sharp";
const root = new URL("../../", import.meta.url).pathname, from = process.argv[2];
const two = async (src, out) => { const { width } = await sharp(src).metadata(); await sharp(src).webp({ quality: 80 }).toFile(`${out}.webp`); await sharp(src).resize(width / 2).webp({ quality: 78 }).toFile(`${out}-small.webp`); };
mkdirSync(`${root}public/renders`, { recursive: true });
for (const f of readdirSync(from).filter((x) => x.endsWith(".png"))) {
  const name = f.slice(0, -4), [, slug, l] = /^(.*)-(en|ar)$/.exec(name) ?? [];
  await two(`${from}/${f}`, slug && existsSync(`${root}public/work/${slug}-concept`) ? `${root}public/work/${slug}-concept/cover-${l}` : existsSync(`${root}public/work/${name}`) ? `${root}public/work/${name}/cover` : `${root}public/renders/${name}`);
}
for (const d of readdirSync(from).filter((x) => /^(wide|tall)-(en|ar)$/.test(x))) {
  mkdirSync(`${root}public/hero/${d}`, { recursive: true });
  await Promise.all(readdirSync(`${from}/${d}`).map((f) => sharp(`${from}/${d}/${f}`).webp({ quality: 72 }).toFile(`${root}public/hero/${d}/${f.replace("png", "webp")}`)));
}
