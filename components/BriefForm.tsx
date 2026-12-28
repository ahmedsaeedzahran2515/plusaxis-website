"use client";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { FormText } from "@/content/types";
import { limits, needKeys, timingKeys, validateBrief, type Brief, type ErrorField, type TypeKey } from "@/lib/brief";
import { Icon } from "./Icon";

declare global { interface Window { turnstile?: { render(el: HTMLElement, o: { sitekey: string; language: string; callback(token: string): void; "expired-callback"(): void }): string; reset(id?: string): void } } }

type Status = "idle" | "sending" | "sent" | "copied" | "copyFailed" | "notSent" | "tooMany" | "invalid";
const empty: Brief = { type: "", needs: [], about: "", timing: "", name: "", email: "", phone: "", company: "" };

interface Props { t: FormText; lang: string; comma: string; services: { key: TypeKey; name: string }[]; whatsapp: string; mailbox: string; likes: Record<string, { type: TypeKey; text: string }> }
export function BriefForm({ t, lang, comma, services, whatsapp, mailbox, likes }: Props) {
  const [b, setB] = useState(empty);
  const [errors, setErrors] = useState<ErrorField[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [server, setServer] = useState<{ ready: boolean; siteKey: string | null }>({ ready: false, siteKey: null });
  const token = useRef(""), trap = useRef<HTMLInputElement>(null), box = useRef<HTMLDivElement>(null), summary = useRef<HTMLDivElement>(null);
  const set = (part: Partial<Brief>) => { setB((x) => ({ ...x, ...part })); setErrors((e) => e.filter((k) => !(k in part))); setStatus("idle"); };

  useEffect(() => { // Start from the service or project the visitor came from.
    const q = new URLSearchParams(location.search), from = q.get("like") ?? "", like = Object.hasOwn(likes, from) ? likes[from] : undefined, type = like?.type ?? services.find((x) => x.key === q.get("type"))?.key;
    if (type) setB((x) => ({ ...x, type, about: like?.text ?? x.about }));
    const plan = new URLSearchParams(location.hash.slice(1)), about = plan.get("about"); // written by the planner
    if (!about) return;
    const wanted = (plan.get("needs") ?? "").split(",");
    setB((x) => ({ ...x, type: services.find((s) => s.key === plan.get("type"))?.key ?? x.type, needs: needKeys.filter((n) => wanted.includes(n)), about: about.slice(0, limits.about) }));
    history.replaceState(null, "", location.pathname);
  }, [likes, services]);
  useEffect(() => { // Offer to send only when the server says it can deliver.
    fetch("/api/brief").then((r) => (r.ok ? r.json() : null)).then((s) => { if (s && s.ready === true) setServer({ ready: true, siteKey: typeof s.siteKey === "string" ? s.siteKey : null }); }).catch(() => undefined);
  }, []);
  useEffect(() => {
    const el = box.current, sitekey = server.siteKey;
    if (!el || !sitekey) return;
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"; s.async = true;
    s.onload = () => window.turnstile?.render(el, { sitekey, language: lang, callback: (v) => (token.current = v), "expired-callback": () => (token.current = "") });
    document.head.append(s);
  }, [server.siteKey, lang]);
  useEffect(() => { if (errors.length && status === "invalid") summary.current?.focus(); }, [errors, status]);

  const from = [b.name, b.company, b.email, b.phone].map((x) => x.trim()).filter(Boolean).join(comma);
  const rows = ([
    [t.briefLabels.type, services.find((x) => x.key === b.type)?.name], [t.briefLabels.needs, b.needs.map((n) => t.needsList[n]).join(comma)], [t.briefLabels.about, b.about.trim()],
    [t.briefLabels.timing, b.timing && t.timings[b.timing]], [t.briefLabels.from, from],
  ] as [string, string][]).filter(([, v]) => v);

  const summaryText = [`${t.briefTitle} | PlusAxis`, ...rows.map(([k, v]) => `${k}: ${v}`)].join("\n");
  const direct = Boolean(whatsapp || mailbox);
  const copy = async () => {
    try { await navigator.clipboard.writeText(summaryText); setStatus("copied"); } catch { setStatus("copyFailed"); }
  };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!server.ready) return copy();
    const found = validateBrief(b);
    setErrors(found);
    if (found.length) return setStatus("invalid");
    setStatus("sending");
    try {
      const res = await fetch("/api/brief", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...b, website: trap.current?.value ?? "", token: token.current }) });
      const body = (await res.json().catch(() => ({}))) as { code?: string; errors?: ErrorField[] };
      if (res.ok && body.code === "sent") return setStatus("sent");
      if (res.status === 422 && body.errors?.length) { setErrors(body.errors); return setStatus("invalid"); }
      window.turnstile?.reset(); token.current = "";
      setStatus(res.status === 429 ? "tooMany" : "notSent");
    } catch { setStatus("notSent"); }
  };

  const bad = (k: ErrorField) => errors.includes(k);
  const err = (k: ErrorField): ReactNode => bad(k) && <p className="err" id={`e-${k}`}><Icon name="alert" />{t.errors[k]}</p>;
  const link = (k: ErrorField) => ({ "aria-invalid": bad(k) || undefined, "aria-describedby": bad(k) ? `e-${k}` : undefined });
  const firstId: Record<ErrorField, string> = { type: `type-${services[0]?.key}`, about: "about", timing: "timing-soon", name: "name", email: "email" };
  const message = { idle: "", sending: t.sending, sent: "", copied: t.copied, copyFailed: t.copyFailed, notSent: t.notSent, tooMany: t.tooMany, invalid: "" }[status];
  const wrong = status === "copyFailed" || status === "notSent" || status === "tooMany";

  return (
    <form className="bf" onSubmit={submit} noValidate>
      <div className="bf-steps">
        {status === "invalid" && errors.length > 0 && <div className="bf-sum" role="alert" tabIndex={-1} ref={summary}><p><Icon name="alert" />{t.invalid} {t.check}</p><ul>{errors.map((k) => <li key={k}><a href={`#${firstId[k]}`} onClick={(e) => { e.preventDefault(); document.getElementById(firstId[k])?.focus(); }}>{t.errors[k]}</a></li>)}</ul></div>}
        <fieldset {...link("type")}><legend>{t.type}</legend><div className="chips">{services.map(({ key: k, name }) => <label key={k}><input type="radio" name="type" id={`type-${k}`} checked={b.type === k} onChange={() => set({ type: k })} /><span>{name}</span></label>)}</div>{err("type")}</fieldset>
        <fieldset aria-describedby="needs-hint"><legend>{t.needs}</legend><p className="hint" id="needs-hint">{t.needsHint}</p><div className="chips">{needKeys.map((k) => <label key={k}><input type="checkbox" name="needs" checked={b.needs.includes(k)} onChange={() => set({ needs: needKeys.filter((n) => (n === k ? !b.needs.includes(k) : b.needs.includes(n))) })} /><span>{t.needsList[k]}</span></label>)}</div></fieldset>
        <div className="q"><label htmlFor="about">{t.about}</label><p className="hint" id="about-hint">{t.aboutHint}</p><textarea id="about" rows={5} maxLength={limits.about} value={b.about} placeholder={t.aboutPlaceholder} onChange={(e) => set({ about: e.target.value })} {...link("about")} aria-describedby={bad("about") ? "e-about about-hint" : "about-hint"} />{err("about")}</div>
        <fieldset {...link("timing")}><legend>{t.timing}</legend><div className="chips">{timingKeys.map((k) => <label key={k}><input type="radio" name="timing" id={`timing-${k}`} checked={b.timing === k} onChange={() => set({ timing: k })} /><span>{t.timings[k]}</span></label>)}</div>{err("timing")}</fieldset>
        <fieldset><legend>{t.contact}</legend><div className="fields">
          <div><label htmlFor="name">{t.name}</label><input id="name" type="text" autoComplete="name" maxLength={limits.name} value={b.name} onChange={(e) => set({ name: e.target.value })} {...link("name")} />{err("name")}</div>
          <div><label htmlFor="email">{t.email}</label><input id="email" type="email" dir="ltr" autoComplete="email" maxLength={limits.email} value={b.email} onChange={(e) => set({ email: e.target.value })} {...link("email")} />{err("email")}</div>
          <div><label htmlFor="phone">{t.phone} <span className="hint">({t.optional})</span></label><input id="phone" type="tel" dir="ltr" autoComplete="tel" maxLength={limits.phone} value={b.phone} onChange={(e) => set({ phone: e.target.value })} /></div>
          <div><label htmlFor="company">{t.company} <span className="hint">({t.optional})</span></label><input id="company" type="text" autoComplete="organization" maxLength={limits.company} value={b.company} onChange={(e) => set({ company: e.target.value })} /></div>
        </div></fieldset>
        <div className="trap" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" ref={trap} type="text" tabIndex={-1} autoComplete="off" /></div>
      </div>
      <aside className="bf-doc" aria-label={t.briefTitle}>
        <div className="paper"><h2>{t.briefTitle}</h2>
          {rows.length ? <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd dir="auto">{v}</dd></div>)}</dl> : <p className="muted">{t.briefEmpty}</p>}</div>
        {status === "sent" ? <div className="sent" role="status"><Icon name="check" /><div><strong>{t.sent}</strong><p>{t.sentText}</p></div></div> : (<>
          {!server.ready && <p className="offline">{direct ? t.otherWays : t.offline}</p>}
          {!server.ready && rows.length > 0 && whatsapp && <a className="btn" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(summaryText)}`}><Icon name="whatsapp" />{t.byWhatsapp}</a>}
          {!server.ready && rows.length > 0 && mailbox && <a className={whatsapp ? "btn ghost" : "btn"} href={`mailto:${mailbox}?subject=${encodeURIComponent(t.briefTitle)}&body=${encodeURIComponent(summaryText)}`}><Icon name="email" />{t.byEmail}</a>}
          {server.siteKey && <div ref={box} />}
          {server.ready && <button type="submit" className="btn" disabled={status === "sending"}>{status === "sending" ? t.sending : t.send}</button>}</>)}
        <button type={server.ready ? "button" : "submit"} className={server.ready || direct ? "btn ghost" : "btn"} onClick={server.ready ? copy : undefined} disabled={rows.length === 0}>{t.copy}</button>
        <p className={wrong ? "bf-msg wrong" : "bf-msg"} role="status">{wrong && <Icon name="alert" />}{message}</p>
      </aside>
    </form>
  );
}
