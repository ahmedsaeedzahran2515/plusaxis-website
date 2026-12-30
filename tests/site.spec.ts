import { readdirSync, readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { content, locales } from "../content/index";
import { company } from "../content/company";
import { allPages } from "../lib/pages";
import { projects } from "../lib/projects";

const all = locales.flatMap((l) => allPages(l).map((p) => ({ l, p, path: `/${l}${p.path}` })));
const watch = (page: Page) => { const bad: string[] = []; page.on("console", (m) => { if (m.type() === "error") bad.push(m.text()); }); page.on("pageerror", (e) => bad.push(e.message)); return bad; };

for (const { l, p, path } of all) {
  test(`${path}: head, structure, accessibility, no overflow`, async ({ page }) => {
    const bad = watch(page);
    await page.emulateMedia({ reducedMotion: "reduce" });
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", l); await expect(page.locator("html")).toHaveAttribute("dir", content[l].dir);
    await expect(page).toHaveTitle(p.title); await expect(page.locator("h1")).toHaveText(p.h1);
    expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toMatch(new RegExp(`${path}$`));
    await expect(page.locator('meta[name="google-site-verification"]')).toHaveCount(1);
    for (const other of [...locales, "x-default"]) await expect(page.locator(`link[rel="alternate"][hreflang="${other}"]`)).toHaveCount(1);
    const image = new URL((await page.locator('meta[property="og:image"]').getAttribute("content")) ?? "");
    expect((await page.request.get(image.pathname)).status()).toBe(200);
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? ""); expect(ld["@graph"].length).toBeGreaterThan(2);
    const levels = await page.locator("h1,h2,h3,h4").evaluateAll((els) => els.map((e) => Number(e.tagName[1]))); levels.forEach((n, i) => { if (i) expect(n - (levels[i - 1] ?? 0)).toBeLessThanOrEqual(1); });
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target).join(" | ")}`)).toEqual([]);
    for (const width of [320, 390, 820, 1440]) { await page.setViewportSize({ width, height: 900 }); expect(await page.evaluate(() => document.documentElement.scrollWidth), `width ${width}`).toBeLessThanOrEqual(width); }
    expect(bad).toEqual([]);
  });
}
const live = new Set(projects.flatMap((p) => [p.url, p.also?.url]).filter(Boolean));
test("every internal link and anchor leads somewhere", async ({ page, request }) => {
  test.setTimeout(90_000);
  const seen = new Map<string, number>();
  for (const { path } of all) {
    await page.goto(path);
    for (const raw of await page.locator("a[href]").evaluateAll((a) => a.map((x) => (x as HTMLAnchorElement).getAttribute("href") ?? ""))) {
      const url = new URL(raw, page.url()); if (!url.protocol.startsWith("http")) continue;
      if (url.protocol === "https:" && path.includes("/blog/")) continue; // sources quoted in articles
      if (live.has(url.href)) continue; // our own products, on their own addresses
      expect(url.host, raw).toBe("localhost:8788");
      if (!seen.has(url.pathname)) seen.set(url.pathname, (await request.get(url.pathname)).status());
      expect(seen.get(url.pathname), raw).toBe(200);
      if (url.hash && url.pathname === new URL(page.url()).pathname) await expect(page.locator(url.hash)).toHaveCount(1);
    }
  }
});
test("titles and descriptions are unique and a sensible length", () => {
  for (const l of locales) { const m = allPages(l); expect(new Set(m.map((x) => x.h1)).size).toBe(m.length); expect(new Set(m.map((x) => x.title)).size).toBe(m.length); expect(new Set(m.map((x) => x.description)).size).toBe(m.length); m.forEach((x) => { expect(x.title.length, x.title).toBeLessThanOrEqual(70); expect(x.description.length, x.description).toBeLessThanOrEqual(170); }); }
});
test("both languages have the same shape, with no empty text", () => {
  const shape = (v: unknown, at = ""): string[] => typeof v === "object" && v !== null ? Object.entries(v).flatMap(([k, x]) => shape(x, `${at}.${k}`)) : (expect(String(v).trim() ? "ok" : `empty ${at}`).toBe("ok"), [at]);
  expect(shape(content.ar)).toEqual(shape(content.en));
});
test("root redirects by language and remembers the switch", async ({ browser }) => {
  const c = await browser.newContext({ locale: "ar-EG" }); const page = await c.newPage();
  await page.goto("/"); await expect(page).toHaveURL(/\/ar$/);
  await page.goto("/ar/about"); await page.locator(".lang").click(); await expect(page).toHaveURL(/\/en\/about$/); await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  await page.goto("/"); await expect(page).toHaveURL(/\/en$/); await c.close();
});
test("missing pages answer 404 in the right language", async ({ page }) => {
  for (const l of locales) { expect((await page.goto(`/${l}/no-such-page`))?.status()).toBe(404); await expect(page.locator("h1")).toHaveText(content[l].notFound.title); }
  expect((await page.goto("/nothing"))?.status()).toBe(404);
});
test("old addresses move permanently", async ({ request }) => {
  for (const l of locales) for (const [from, to] of [["demonstrations", "work"], ["start", "contact"], ["how-we-work", "about#process"]]) {
    const r = await request.get(`/${l}/${from}`, { maxRedirects: 0 }); expect(r.status()).toBe(301); expect(r.headers().location).toBe(`/${l}/${to}`);
  }
});
test("our products say so, link to the live site, and come before the concepts", async ({ page }) => {
  const products = projects.filter((p) => p.kind === "product"); expect(projects.slice(0, products.length)).toEqual(products);
  for (const l of locales) for (const p of products) {
    await page.goto(`/${l}/work/${p.slug}`); await expect(page.getByText(content[l].common.product, { exact: true }).first()).toBeVisible(); await expect(page.getByText(content[l].common.productNote)).toBeVisible();
    await expect(page.locator(".p-intro a.btn").first()).toHaveAttribute("href", p.url!); if (p.note) await expect(page.getByText(p.note[l])).toBeVisible();
  }
});
test("concepts are labelled wherever they appear, and only confirmed services are published", async ({ page, request }) => {
  for (const l of locales) {
    const concepts = projects.filter((p) => p.kind === "concept"), label = content[l].common.concept;
    await page.goto(`/${l}/work`); await expect(page.getByText(label, { exact: true })).toHaveCount(concepts.length);
    for (const p of concepts) { await page.goto(`/${l}/work/${p.slug}`); await expect(page.getByText(label, { exact: true }).first()).toBeVisible(); await expect(page.getByText(content[l].common.conceptNote)).toBeVisible(); }
    if (!company.services.includes("store")) expect((await request.get(`/${l}/services/online-stores`)).status()).toBe(404);
  }
});
test("contact details appear only when the company file has them", async ({ page }) => {
  await page.goto("/en"); await expect(page.locator('a[href^="https://wa.me/"]').first()).toHaveCount(company.whatsapp ? 1 : 0); await expect(page.locator('a[href^="mailto:"]').first()).toHaveCount(company.email ? 1 : 0);
});
test("security headers, sitemap and robots", async ({ request }) => {
  const h = (await request.get("/en")).headers(); expect(h["x-content-type-options"]).toBe("nosniff"); expect(h["content-security-policy"]).toContain("frame-ancestors 'none'"); expect(h["strict-transport-security"]).toBeTruthy();
  expect(((await (await request.get("/sitemap.xml")).text()).match(/<loc>/g) ?? []).length).toBe(all.length); expect((await request.get("/robots.txt")).status()).toBe(200);
});
test("components take colours from the tokens file only", () => {
  for (const f of readdirSync("styles").filter((x) => x !== "tokens.css")) expect(readFileSync(`styles/${f}`, "utf8").match(/#[0-9a-f]{3,8}\b(?=[;\s),])/gi) ?? [], f).toEqual([]);
});
