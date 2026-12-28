import { expect, test } from "@playwright/test";
import { content, locales } from "../content/index";
import { projectFor, projects } from "../lib/projects";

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
