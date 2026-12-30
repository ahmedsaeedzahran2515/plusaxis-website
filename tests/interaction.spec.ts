import { expect, test } from "@playwright/test";
import { content, locales } from "../content/index";
import { articles } from "../lib/articles";
import { projectFor, projects } from "../lib/projects";
import { serviceKeys } from "../lib/site";

for (const l of locales) {
  const t = content[l], f = t.contactPage.form;
  test(`${l}: work filter shows matching projects`, async ({ page }) => {
    await page.goto(`/${l}/work`); const cards = page.locator(".work"); await expect(cards).toHaveCount(projects.length);
    await page.getByLabel(t.services.mobile.name).check(); await expect(cards.filter({ visible: true })).toHaveCount(projectFor("mobile").length); await page.getByLabel(t.workPage.all, { exact: true }).check(); await expect(cards.filter({ visible: true })).toHaveCount(projects.length);
  });
  test(`${l}: form without delivery copies the brief and says it is not sent`, async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]); await page.goto(`/${l}/contact`);
    await expect(page.getByText(f.offline)).toBeVisible(); await expect(page.getByRole("button", { name: f.send, exact: true })).toHaveCount(0); await expect(page.getByRole("button", { name: f.copy })).toBeDisabled();
    await page.getByLabel(t.services.web.name).check(); await page.getByLabel(f.needsList.reports).check(); await page.locator("#about").fill("One shared stock list."); await expect(page.locator(".paper")).toContainText(f.needsList.reports);
    await page.locator("#phone").fill("0100 000 0000"); await expect(page.locator(".paper")).toContainText("0100 000 0000"); await page.getByRole("button", { name: f.copy }).click(); await expect(page.getByText(f.copied)).toBeVisible(); expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("One shared stock list.");
  });
  test(`${l}: form with delivery validates, reports failure and confirms success`, async ({ page }) => {
    let reply = { status: 502, body: { code: "delivery_failed" } };
    await page.route("**/api/brief", (r) => (r.request().method() === "GET" ? r.fulfill({ json: { ready: true, siteKey: null } }) : r.fulfill({ status: reply.status, json: reply.body })));
    await page.goto(`/${l}/contact`); const send = page.getByRole("button", { name: f.send, exact: true }); await send.click();
    await expect(page.locator(".bf-sum")).toBeFocused(); await expect(page.locator(".err")).toHaveCount(5); await expect(page.locator(".err svg")).toHaveCount(5);
    await page.locator(".bf-sum a").last().click(); await expect(page.locator("#email")).toBeFocused();
    await page.getByLabel(f.unsure).check(); await page.locator("#about").fill("Help us connect two systems."); await page.getByLabel(f.timings.exploring).check(); await page.locator("#name").fill("Maya"); await page.locator("#email").fill("maya@example"); await send.click(); await expect(page.locator(".err")).toHaveCount(1);
    await page.locator("#email").fill("maya@example.com"); await send.click(); await expect(page.getByText(f.notSent)).toBeVisible(); await expect(page.getByText(f.sent, { exact: true })).toHaveCount(0);
    reply = { status: 429, body: { code: "too_many" } }; await send.click(); await expect(page.getByText(f.tooMany)).toBeVisible();
    reply = { status: 200, body: { code: "sent" } }; await send.click(); await expect(page.getByText(f.sent, { exact: true })).toBeVisible();
  });
}
test("keyboard: skip link first, and the menu opens and closes on a phone", async ({ page }) => {
  await page.goto("/en"); await page.keyboard.press("Tab"); await expect(page.locator(".skip")).toBeFocused(); await page.keyboard.press("Enter"); await expect(page.locator("#main")).toBeFocused();
  await page.setViewportSize({ width: 390, height: 844 }); await page.locator(".menu-btn").focus(); await page.keyboard.press("Enter"); await expect(page.locator("#menu")).toBeVisible(); await page.keyboard.press("Escape"); await expect(page.locator("#menu")).toBeHidden();
});
test("touch targets are at least 44px on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["/en", "/ar/contact", "/en/work", "/ar/services/mobile-apps"]) { await page.goto(path); const small = await page.locator("button, a.btn, a.link, .top a, .foot a, .chips label, .filter label, .dock a").evaluateAll((els) => els.filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.height < 43.5 || r.width < 40) && !e.closest(".skip, .menu"); }).map((e) => `${e.className} ${e.textContent?.slice(0, 20)} ${Math.round(e.getBoundingClientRect().height)}`)); expect(small, path).toEqual([]); }
});
test("problem tabs work with the keyboard and show one solution", async ({ page }) => {
  await page.goto("/en"); const tabs = page.getByRole("tab"); await tabs.first().focus(); await page.keyboard.press("ArrowDown"); await expect(tabs.nth(1)).toBeFocused(); await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  const next = page.getByRole("tabpanel").filter({ hasText: content.en.stories.problems.tabs[1]!.title });
  await expect(next).toBeVisible(); await expect(page.getByRole("tabpanel").filter({ visible: true })).toHaveCount(1); await expect(next).toBeVisible();
});
test("comparison divider moves with the keyboard", async ({ page }) => {
  await page.goto("/ar/work/store-concept"); const range = page.getByRole("slider"); await range.focus(); await page.keyboard.press("End"); await expect(range).toHaveValue("100");
});
for (const l of locales) test(`${l}: gallery, sequence and stages follow the scroll`, async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 }); await page.goto(`/${l}`);
  const at = (sel: string, p: number) => page.evaluate(([s, k]) => { const r = document.querySelector(s as string)!.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * (k as number), behavior: "instant" }); }, [sel, p] as const);
  await at(".reel", 0.9); await expect(page.locator(".reel canvas")).toHaveClass(/on/);
  await at(".rail", 0); const first = page.locator(".slide").first(), last = page.locator(".slide.end"); await expect(first).toBeInViewport(); await expect(last).not.toBeInViewport();
  await at(".rail", 1); await expect(last).toBeInViewport(); await expect(first).not.toBeInViewport();
  await at(".build", 0.9); await expect(page.locator(".build")).toHaveAttribute("data-step", "3");
  await expect.poll(() => page.locator(".wait").count()).toBeGreaterThan(0); await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: "instant" })); await expect(page.locator(".cta .wait")).toHaveCount(0);
});
test("with reduced motion everything is visible and nothing is pinned", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto("/ar"); await expect(page.locator("html")).not.toHaveClass(/moving/); await expect(page.locator(".b-live")).toBeVisible(); expect(await page.locator(".rail-pin").evaluate((e) => getComputedStyle(e).position)).toBe("static");
});
for (const l of locales) test(`${l}: the live demo runs an order from phone to delivery`, async ({ page }) => {
  const d = content[l].stories.demo; await page.goto(`/${l}`); const demo = page.locator(".demo");
  await demo.getByRole("button", { name: d.more }).click(); await demo.getByRole("button", { name: d.order }).click();
  await expect(demo.locator(".demo-board dd").first()).toHaveText("10"); await expect(demo.locator(".demo-phone")).toContainText(d.phone[0]); await expect(demo.locator(".demo-log li")).toHaveCount(3);
  for (const [i, x] of d.next.entries()) { await demo.getByRole("button", { name: x }).click(); await expect(demo.locator(".demo-phone")).toContainText(d.phone[i + 1]!); }
  await expect(demo.locator(".demo-log li")).toHaveCount(d.log.length); await demo.getByRole("button", { name: d.again }).click(); await expect(demo.locator(".demo-board dd").first()).toHaveText("12");
});
test("services menu opens, lists every service and closes with Escape", async ({ page }) => {
  await page.goto("/ar"); await page.locator(".more-btn").click(); const menu = page.locator("#services-menu"); await expect(menu).toBeVisible(); await expect(menu.getByRole("link")).toHaveCount(serviceKeys.length); await page.keyboard.press("Escape"); await expect(menu).toBeHidden();
});
test("the brief starts from the service or project the visitor came from", async ({ page }) => {
  await page.goto("/en/services/mobile-apps"); await page.locator(".intro .btn").click(); await expect(page).toHaveURL(/contact\?type=mobile/); await expect(page.locator("#type-mobile")).toBeChecked();
  await page.goto("/ar/contact?like=store-concept"); await expect(page.locator("#about")).toHaveValue(new RegExp(projects.find((p) => p.slug === "store-concept")!.title.ar));
  await page.goto("/ar/contact?like=__proto__&type=nothing"); await expect(page.locator("#about")).toHaveValue(""); await expect(page.locator(".chips input:checked")).toHaveCount(0);
});
test("article contents lead to their headings and each language has a feed", async ({ page, request }) => {
  await page.goto("/en/blog/write-a-project-brief"); const links = page.locator(".toc a"); expect(await links.count()).toBe(await page.locator(".prose h2").count()); await links.nth(2).click(); await expect(page.locator(".prose h2").nth(2)).toBeInViewport();
  for (const l of locales) { const r = await request.get(`/${l}/feed.xml`); expect(r.ok()).toBe(true); expect(((await r.text()).match(/<item>/g) ?? []).length).toBe(articles[l].length); }
});
test("buttons on a low phone stay clear of the opening picture", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  for (const l of locales) { await page.goto(`/${l}`); await page.waitForTimeout(300); const [b, a] = await page.evaluate(() => [document.querySelector(".reel .acts-row")!.getBoundingClientRect().bottom, document.querySelector(".reel-art")!.getBoundingClientRect()] as const).then(([x, y]) => [x, y.top + y.height * 0.2]); expect(b).toBeLessThanOrEqual(a!); }
});
for (const l of locales) test(`${l}: the planner builds a plan and hands it to the quote form`, async ({ page }) => {
  const t = content[l].plan, f = content[l].contactPage.form; await page.goto(`/${l}/plan`); await expect(page.getByText(t.empty)).toBeVisible();
  await page.getByLabel(t.kinds.clinic.name, { exact: true }).check(); await page.getByLabel(t.places.both, { exact: true }).check(); await page.getByLabel(f.needsList.payments, { exact: true }).check(); await page.getByLabel(t.userNames.staff, { exact: true }).uncheck();
  const doc = page.locator(".plan-doc"); await expect(doc).toContainText(t.kinds.clinic.screens.customer[0]!); await expect(doc).not.toContainText(t.kinds.clinic.screens.staff[0]!); await expect(doc).toContainText(t.prepare.payments); await expect(doc).toContainText(t.prepare.mobile);
  await page.getByRole("link", { name: t.send }).click(); await expect(page.locator("#type-mobile")).toBeChecked(); await expect(page.getByLabel(f.needsList.payments, { exact: true })).toBeChecked(); await expect(page.locator("#about")).toHaveValue(new RegExp(t.kinds.clinic.name)); await expect(page).toHaveURL(new RegExp(`/${l}/contact$`));
});
test("clinic example books a free time and shows it at reception", async ({ page }) => {
  const b = content.ar.stories.trials.booking; await page.goto("/ar/work/clinic-concept"); await expect(page.getByLabel("10:00")).toBeDisabled(); await page.getByLabel("10:30").check(); await page.getByRole("button", { name: b.confirm }).click();
  await expect(page.locator(".slots .mine")).toHaveText(b.you); await page.getByRole("button", { name: b.change }).click(); await expect(page.locator(".slots .mine")).toHaveCount(0);
});
test("kitchen example moves an order from new to delivered", async ({ page }) => {
  const k = content.en.stories.trials.kitchen; await page.goto("/en/work/restaurant-concept"); await page.getByRole("button", { name: k.order }).click();
  for (const [i, n] of k.next.entries()) { await page.getByRole("button", { name: `${n} #319` }).click(); await expect(page.locator(".demo-phone")).toContainText(k.status[i + 1]!); }
  await expect(page.locator(".kitchen .mine")).toHaveCount(0); await page.getByRole("button", { name: k.again }).click(); await expect(page.getByRole("button", { name: k.order })).toBeVisible();
});
test("opening scene moves evenly under a mouse wheel and rests on one picture", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 }); await page.goto("/ar"); await page.mouse.move(700, 500); await expect(page.locator(".reel canvas")).toHaveClass(/on/, { timeout: 15_000 });
  await page.evaluate(() => {
    const w = window as unknown as { log: number[]; mix: number }, art = document.querySelector(".reel-art")!, draw = CanvasRenderingContext2D.prototype.drawImage; w.log = []; w.mix = 1;
    CanvasRenderingContext2D.prototype.drawImage = function (this: CanvasRenderingContext2D, ...a: unknown[]) { w.mix = this.globalAlpha; (draw as (...x: unknown[]) => void).apply(this, a); } as typeof draw;
    const step = () => { w.log.push(new DOMMatrix(getComputedStyle(art).transform).f); requestAnimationFrame(step); }; requestAnimationFrame(step);
  });
  for (let i = 0; i < 8; i++) { await page.mouse.wheel(0, 100); await page.waitForTimeout(90); }
  await page.waitForTimeout(900);
  const { log, mix } = await page.evaluate(() => { const w = window as unknown as { log: number[]; mix: number }; return { log: w.log, mix: w.mix }; });
  const steps = log.slice(1).map((y, i) => y - log[i]!).filter((d) => Math.abs(d) > 0.01);
  expect(steps.length).toBeGreaterThan(10); expect(steps.filter((d) => d > 0.5), "never moves backwards").toEqual([]);
  expect(Math.max(...steps.map(Math.abs)), "largest jump in one frame").toBeLessThan(45); // a 100 px wheel step moved the scene at once before
  expect(mix).toBe(1);
});
test("every picture of the opening scene is published", async ({ request }) => {
  for (const [kind, n] of [["wide", 95], ["tall", 71]] as const) for (const l of locales) expect((await Promise.all(Array.from({ length: n }, (_, i) => request.get(`/hero/${kind}-${l}/${String(i).padStart(2, "0")}.webp`)))).filter((r) => r.headers()["content-type"] !== "image/webp").length).toBe(0);
});
test("property example filters the list and the map together", async ({ page }) => {
  const s = content.ar.stories.trials.search; await page.goto("/ar/work/property-concept"); await expect(page.locator(".homes-list li")).toHaveCount(3); await page.getByLabel(s.more[1]).check(); await expect(page.locator(".homes-list li")).toHaveCount(1); await expect(page.locator(".homes-map .on")).toHaveCount(1);
  await page.getByLabel(s.budget).fill("3"); await expect(page.getByText(s.none)).toBeVisible(); await page.getByRole("button", { name: s.clear }).click(); await expect(page.locator(".homes-list li")).toHaveCount(4);
});
test("finance example moves money from owed to the bank", async ({ page }) => {
  const m = content.en.stories.trials.money; await page.goto("/en/work/finance-concept"); for (let i = 0; i < 4; i++) await page.getByRole("button", { name: m.pay }).first().click();
  await expect(page.locator(".purse")).toContainText("1,061,050"); await expect(page.locator(".purse")).toContainText(m.all); await page.getByRole("button", { name: m.undo }).first().click(); await expect(page.locator(".purse")).toContainText("935,050");
});
