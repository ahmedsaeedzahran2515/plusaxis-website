// Runs after `next build`: adds a content security policy to every page and writes Cloudflare's _headers and _routes.json.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = new URL("../out/", import.meta.url).pathname;
const pages = readdirSync(out, { recursive: true }).filter((f) => f.endsWith(".html"));
const TURNSTILE = "https://challenges.cloudflare.com";

for (const page of pages) {
  const file = join(out, page);
  const html = readFileSync(file, "utf8");
  const hashes = new Set();
  for (const [, attrs, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc=/.test(attrs) || /application\/(ld\+)?json/.test(attrs)) continue;
    hashes.add(`'sha256-${createHash("sha256").update(code).digest("base64")}'`);
  }
  const start = /^(en|ar)\/contact\.html$/.test(page) ? ` ${TURNSTILE}` : "";
  const policy = [
    "default-src 'self'", `script-src 'self' ${[...hashes].join(" ")}${start}`, "style-src 'self' 'unsafe-inline'", "img-src 'self' data:", "font-src 'self'",
    "connect-src 'self'", start ? `frame-src${start}` : "frame-src 'none'", "object-src 'none'", "base-uri 'self'", "form-action 'self'",
  ].join("; ");
  if (!/<meta charSet="utf-8"\/?>/i.test(html)) throw new Error(`No charset tag in ${page}, cannot place the policy`);
  writeFileSync(file, html.replace(/<meta charSet="utf-8"\/?>/i, (m) => `${m}<meta http-equiv="Content-Security-Policy" content="${policy}"/>`));
}

writeFileSync(join(out, "_headers"), `/*
  Content-Security-Policy: frame-ancestors 'none'; object-src 'none'; base-uri 'self'
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Cross-Origin-Opener-Policy: same-origin

/_next/static/*
  Cache-Control: public, max-age=31536000, immutable

/fonts/*
  Cache-Control: public, max-age=2592000

/brand/*
  Cache-Control: public, max-age=604800

/work/*
  Cache-Control: public, max-age=604800

/hero/*
  Cache-Control: public, max-age=604800

/renders/*
  Cache-Control: public, max-age=604800
`);
writeFileSync(join(out, "_routes.json"), JSON.stringify({ version: 1, include: ["/", "/api/*"], exclude: [] }));
const sitemap = readFileSync(join(out, "robots.txt"), "utf8");
console.log(`Policy added to ${pages.length} pages.`);
if (/Disallow: \/\s*$/m.test(sitemap)) console.warn("\nSITE_URL is not set: this build asks search engines NOT to index it. Set SITE_URL for production.\n");
