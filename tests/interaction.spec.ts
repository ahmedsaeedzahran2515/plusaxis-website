import { expect, test } from "@playwright/test";
import { content, locales } from "../content/index";

for (const l of locales) {
  const t = content[l], f = t.startPage.form, s = t.home.stack;
  test(`${l}: layered product by keyboard, button and pointer`, async ({ page }) => {
    await page.goto(`/${l}`);
    const tags = page.locator(".tag");
    await tags.nth(1).focus(); await page.keyboard.press("Enter"); await expect(tags.nth(1)).toHaveAttribute("aria-pressed", "true"); await expect(page.locator(".say")).toContainText(s.layers[1].say); await expect(page.locator(".layer.ghost")).toHaveCount(1);
    await page.keyboard.press("Enter"); await expect(page.locator(".say")).toHaveText(s.hint);
    const angle = () => page.locator(".space").evaluate((e) => Number((e as HTMLElement).style.getPropertyValue("--angle")));
    const a0 = await angle(); await page.getByRole("button", { name: s.turnRight }).click(); expect(await angle()).not.toBe(a0);
    await page.evaluate(() => scrollTo(0, 0)); const box = await page.locator(".scene").boundingBox(); if (!box) throw new Error("no scene"); const a1 = await angle();
    const x = box.x + box.width * (l === "ar" ? 0.58 : 0.4), y = box.y + box.height * 0.28; await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + 90, y, { steps: 4 }); await page.mouse.up(); expect(await angle()).not.toBe(a1);
    await expect(page.locator('.tag[aria-pressed="true"]')).toHaveCount(0); await page.mouse.click(x, y); await expect(tags.nth(0)).toHaveAttribute("aria-pressed", "true");
  });
  test(`${l}: process tabs follow the arrow keys and the reading direction`, async ({ page }) => {
    await page.goto(`/${l}`); const tabs = page.getByRole("tab"); await tabs.nth(0).focus(); await page.keyboard.press(l === "ar" ? "ArrowLeft" : "ArrowRight");
    await expect(tabs.nth(1)).toBeFocused(); await expect(page.getByRole("tabpanel")).toContainText(t.process.stages[1].decision);
  });
  test(`${l}: form without delivery copies the brief and says it is not sent`, async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]); await page.goto(`/${l}/start`);
    await expect(page.getByText(f.offline)).toBeVisible(); await expect(page.getByRole("button", { name: f.send, exact: true })).toHaveCount(0); await expect(page.getByRole("button", { name: f.copy })).toBeDisabled();
    await page.getByLabel(f.types.web).check(); await page.getByLabel(f.needsList.reports).check(); await page.locator("#about").fill("One shared stock list."); await expect(page.locator(".paper")).toContainText(f.needsList.reports);
    await page.getByRole("button", { name: f.copy }).click(); await expect(page.getByText(f.copied)).toBeVisible(); expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("One shared stock list.");
  });
  test(`${l}: form with delivery validates, reports failure and confirms success`, async ({ page }) => {
    let reply = { status: 502, body: { code: "delivery_failed" } };
    await page.route("**/api/brief", (r) => (r.request().method() === "GET" ? r.fulfill({ json: { ready: true, siteKey: null } }) : r.fulfill({ status: reply.status, json: reply.body })));
    await page.goto(`/${l}/start`); const send = page.getByRole("button", { name: f.send, exact: true }); await send.click();
    await expect(page.locator(".bf-sum")).toBeFocused(); await expect(page.locator(".err")).toHaveCount(5); await expect(page.locator(".err svg")).toHaveCount(5);
    await page.locator(".bf-sum a").last().click(); await expect(page.locator("#email")).toBeFocused();
    await page.getByLabel(f.types.unsure).check(); await page.locator("#about").fill("Help us connect two systems."); await page.getByLabel(f.timings.exploring).check(); await page.locator("#name").fill("Maya"); await page.locator("#email").fill("maya@example"); await send.click(); await expect(page.locator(".err")).toHaveCount(1);
    await page.locator("#email").fill("maya@example.com"); await send.click(); await expect(page.getByText(f.notSent)).toBeVisible(); await expect(page.getByText(f.sent, { exact: true })).toHaveCount(0);
    reply = { status: 429, body: { code: "too_many" } }; await send.click(); await expect(page.getByText(f.tooMany)).toBeVisible();
    reply = { status: 200, body: { code: "sent" } }; await send.click(); await expect(page.getByText(f.sent, { exact: true })).toBeVisible();
  });
  test(`${l}: demonstrations respond`, async ({ page }) => {
    const d = t.demos; await page.goto(`/${l}/demonstrations`); const od = page.locator(".od");
    await od.getByRole("button", { name: /2051/ }).click(); await expect(od.getByText(d.orders.blocked)).toBeVisible(); await od.getByRole("button", { name: d.orders.restock }).click(); await od.getByRole("button", { name: d.orders.actions[0] }).click(); await expect(od.locator(".od-log")).toContainText("2051");
    await od.getByRole("searchbox").fill("zzz"); await expect(od.getByText(d.orders.none)).toBeVisible();
    const slider = page.locator("#courier"); await slider.focus(); await page.keyboard.press("End"); await expect(page.getByText(d.track.arrived)).toBeVisible(); await page.getByRole("button", { name: d.track.restart }).click(); await expect(slider).toHaveValue("0");
    await page.getByRole("switch", { name: d.flow.toggles.pay }).check(); await page.getByRole("button", { name: d.flow.run }).click(); await expect(page.locator(".fd-result")).toHaveText(d.flow.results.pay, { timeout: 6000 }); await expect(page.locator(".fd-line .skip")).toHaveCount(2);
  });
}
test("keyboard: skip link first, and the menu opens and closes on a phone", async ({ page }) => {
  await page.goto("/en"); await page.keyboard.press("Tab"); await expect(page.locator(".skip")).toBeFocused(); await page.keyboard.press("Enter"); await expect(page.locator("#main")).toBeFocused();
  await page.setViewportSize({ width: 390, height: 844 }); await page.locator(".menu-btn").focus(); await page.keyboard.press("Enter"); await expect(page.locator("#menu")).toBeVisible(); await page.keyboard.press("Escape"); await expect(page.locator("#menu")).toBeHidden();
});
test("touch targets are at least 44px on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["/en", "/ar/start", "/en/demonstrations"]) { await page.goto(path); const small = await page.locator("button, a.btn, a.link, .top a, .foot a, .chips label, .switch").evaluateAll((els) => els.filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.height < 43.5 || r.width < 40) && !e.closest(".skip, .menu"); }).map((e) => `${e.className} ${e.textContent?.slice(0, 20)} ${Math.round(e.getBoundingClientRect().height)}`)); expect(small, path).toEqual([]); }
});
