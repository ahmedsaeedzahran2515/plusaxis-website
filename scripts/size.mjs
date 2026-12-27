// Prints what the browser downloads for each page: compressed HTML and JavaScript. Fails if the home page passes its budget.
import { readFileSync } from "node:fs";
import { brotliCompressSync, gzipSync } from "node:zlib";
const out = new URL("../out/", import.meta.url).pathname;
const kb = (n) => (n / 1024).toFixed(1);
const budget = 140; // KB gzip. Next.js and React are about 133 of it; see README.
for (const p of ["en", "ar", "en/services/web-platforms", "en/work/store-concept", "en/contact"]) {
  const html = readFileSync(`${out}${p}.html`, "utf8");
  const files = new Set([...html.matchAll(/<script\b(?![^>]*noModule)[^>]*src="([^"]+)"/g)].map((m) => m[1]));
  let gz = 0, br = 0;
  for (const f of files) { const b = readFileSync(out + decodeURIComponent(f)); gz += gzipSync(b, { level: 9 }).length; br += brotliCompressSync(b).length; }
  console.log(`${p.padEnd(28)} html ${kb(gzipSync(html).length)} KB gzip | js ${kb(gz)} KB gzip, ${kb(br)} KB brotli`);
  if (p === "en" && gz / 1024 > budget) { console.error(`Home page JavaScript is over ${budget} KB.`); process.exitCode = 1; }
}
