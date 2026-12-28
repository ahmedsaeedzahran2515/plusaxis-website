import { expect, test } from "@playwright/test";
import { chooseLocale } from "../functions/index";
import { onRequestGet, onRequestPost, type Env } from "../functions/api/brief";

const good = { type: "web", needs: ["admin", "nonsense"], about: "One stock list for three branches.", timing: "soon", name: "Maya", email: "maya@example.com", phone: "+20 100", company: "" };
const store = () => { const m = new Map<string, string>(); return { m, get: async (k: string) => m.get(k) ?? null, put: async (k: string, v: string) => void m.set(k, v) }; };
const full = (): Env => ({ RESEND_API_KEY: "k", BRIEF_TO: "a@b.co", BRIEF_FROM: "c@d.co", RATE_SALT: "s", BRIEF_LIMIT: store() });
const post = (body: unknown, env: Env, headers: Record<string, string> = {}) =>
  onRequestPost({ env, request: new Request("https://site.test/api/brief", { method: "POST", headers: { "Content-Type": "application/json", "cf-connecting-ip": "1.2.3.4", ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) }) });
const realFetch = globalThis.fetch;
test.afterEach(() => { globalThis.fetch = realFetch; });
test.describe.configure({ mode: "serial" });

test("language: cookie, then browser order, then English", () => {
  expect(chooseLocale("", "ar-EG,en;q=0.5")).toBe("ar");
  expect(chooseLocale("", "fr,en;q=0.4,ar;q=0.8")).toBe("ar");
  expect(chooseLocale("lang=en", "ar")).toBe("en");
  expect(chooseLocale("lang=xx", "de")).toBe("en");
  expect(chooseLocale("", "ar;q=0,de")).toBe("en");
});
test("says it is not ready, and never claims success, without delivery settings", async () => {
  expect(await (await onRequestGet({ env: {}, request: new Request("https://site.test/") })).json()).toEqual({ ready: false, siteKey: null });
  const res = await post(good, {});
  expect(res.status).toBe(503); expect(await res.json()).toEqual({ code: "not_configured" });
});
test("rejects bad input", async () => {
  expect((await post("{", full())).status).toBe(400);
  expect((await post("null", full())).status).toBe(400);
  expect((await post(good, full(), { "Content-Type": "text/plain" })).status).toBe(415);
  expect((await post(good, full(), { origin: "https://evil.test" })).status).toBe(403);
  expect((await post({ ...good, about: "x".repeat(20_000) }, full())).status).toBe(413);
  const res = await post({ ...good, email: "not-an-email", type: "hack" }, full());
  expect(res.status).toBe(422); expect(await res.json()).toEqual({ code: "invalid", errors: ["type", "email"] });
});
test("honeypot, delivery and rate limit", async () => {
  const env = full(); let sent: Record<string, unknown>[] = [];
  globalThis.fetch = async (_u, init) => { sent.push(JSON.parse(String(init?.body))); return new Response("{}"); };
  expect((await post({ ...good, website: "spam" }, env)).status).toBe(400); expect(sent).toHaveLength(0);
  for (let i = 0; i < 5; i++) expect((await post({ ...good, name: "Maya\r\nBcc: x@y.z" }, env)).status).toBe(200);
  expect((await post(good, env)).status).toBe(429); expect(sent).toHaveLength(5);
  expect(String(sent[0]?.subject)).not.toContain("\n"); expect(String(sent[0]?.text)).toContain("Phone: +20 100"); expect(sent[0]?.reply_to).toBe("maya@example.com");
  expect([...(env.BRIEF_LIMIT as ReturnType<typeof store>).m.keys()].join()).not.toContain("1.2.3.4");
});
test("a failed delivery is reported as failed", async () => {
  globalThis.fetch = async () => new Response("no", { status: 500 });
  expect((await post(good, full())).status).toBe(502);
});
test("Turnstile is enforced when configured", async () => {
  const env = { ...full(), TURNSTILE_SITE_KEY: "p", TURNSTILE_SECRET_KEY: "q" };
  globalThis.fetch = async (u) => new Response(JSON.stringify({ success: String(u).includes("turnstile") ? false : true }));
  expect((await post(good, env)).status).toBe(400); expect((await post({ ...good, token: "t" }, env)).status).toBe(400);
  globalThis.fetch = async () => new Response(JSON.stringify({ success: true }));
  expect((await post({ ...good, token: "t" }, env)).status).toBe(200);
});
