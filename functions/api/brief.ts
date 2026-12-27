import { readBrief, validateBrief, type Brief } from "../../lib/brief";

interface KV { get(key: string): Promise<string | null>; put(key: string, value: string, options: { expirationTtl: number }): Promise<void> }
export interface Env {
  RESEND_API_KEY?: string;
  BRIEF_TO?: string;
  BRIEF_FROM?: string;
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  RATE_SALT?: string;
  BRIEF_LIMIT?: KV;
}
interface Context { request: Request; env: Env }

const MAX_PER_HOUR = 5;
const MAX_BYTES = 16_000;

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });

/** Delivery counts as ready only with every piece in place, including the store that limits abuse. */
const isReady = (env: Env) => Boolean(env.RESEND_API_KEY && env.BRIEF_TO && env.BRIEF_FROM && env.BRIEF_LIMIT && env.RATE_SALT);
const usesTurnstile = (env: Env) => Boolean(env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY);

export const onRequestGet = ({ env }: Context) =>
  json(200, { ready: isReady(env), siteKey: isReady(env) && usesTurnstile(env) ? env.TURNSTILE_SITE_KEY : null });

export async function onRequestPost({ request, env }: Context): Promise<Response> {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return json(403, { code: "forbidden" });
  if (!request.headers.get("content-type")?.startsWith("application/json")) return json(415, { code: "invalid" });

  const raw = await request.text();
  if (raw.length > MAX_BYTES) return json(413, { code: "invalid" });
  let input: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") throw new Error("not an object");
    input = parsed as Record<string, unknown>;
  } catch {
    return json(400, { code: "invalid" });
  }

  const brief = readBrief(input);
  const errors = validateBrief(brief);
  if (errors.length) return json(422, { code: "invalid", errors });
  // The honeypot field is hidden from people. We refuse openly instead of pretending the brief was sent.
  if (typeof input.website === "string" && input.website) return json(400, { code: "rejected" });
  if (!isReady(env)) return json(503, { code: "not_configured" });

  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  if (!(await underLimit(env.BRIEF_LIMIT as KV, env.RATE_SALT as string, ip))) return json(429, { code: "too_many" });
  if (usesTurnstile(env) && !(await passesTurnstile(env, input.token, ip))) return json(400, { code: "rejected" });

  return (await deliver(env, brief)) ? json(200, { code: "sent" }) : json(502, { code: "delivery_failed" });
}

async function underLimit(store: KV, salt: string, ip: string): Promise<boolean> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${salt}:${ip}`));
  const id = [...new Uint8Array(digest)].slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("");
  const key = `brief:${Math.floor(Date.now() / 3_600_000)}:${id}`;
  const used = Number((await store.get(key)) ?? 0);
  if (used >= MAX_PER_HOUR) return false;
  await store.put(key, String(used + 1), { expirationTtl: 3600 });
  return true;
}

async function passesTurnstile(env: Env, token: unknown, ip: string): Promise<boolean> {
  if (typeof token !== "string" || !token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip: ip }),
    });
    return ((await res.json()) as { success?: boolean }).success === true;
  } catch {
    return false;
  }
}

async function deliver(env: Env, b: Brief): Promise<boolean> {
  const text = [`Type: ${b.type}`, `Needs: ${b.needs.join(", ") || "none chosen"}`, `Timing: ${b.timing}`, `Name: ${b.name}`, `Email: ${b.email}`, `Phone: ${b.phone || "not given"}`, `Company: ${b.company || "not given"}`, "", b.about].join("\n");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.BRIEF_FROM, to: [env.BRIEF_TO], reply_to: b.email, subject: `New quote request: ${b.type}, ${b.name}`, text }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
