"use client";
import { useState } from "react";
import { planKinds, planUsers, type FormText, type PlanKind, type Planner as Text, type PlanUser } from "@/content/types";
import { needKeys, type NeedKey } from "@/lib/brief";
import { Icon } from "./Icon";
type Place = keyof Text["places"];
interface Props { t: Text; needs: FormText["needsList"]; contact: string; concepts: Partial<Record<PlanKind, { href: string; title: string }>> }
/** Turns a few choices into the scope of a first version. Works in the page only: choices travel to the form in the address after #, which is never sent to a server. */
export function Planner({ t, needs, contact, concepts }: Props) {
  const [kind, setKind] = useState<PlanKind | "">(""), [users, setUsers] = useState<PlanUser[]>(["customer", "staff"]), [place, setPlace] = useState<Place>("web"), [want, setWant] = useState<NeedKey[]>([]), [said, setSaid] = useState("");
  const flip = <T extends string>(all: readonly T[], on: T[], k: T) => all.filter((x) => (x === k ? !on.includes(k) : on.includes(x)));
  const k = kind ? t.kinds[kind] : null, near = kind ? concepts[kind] : undefined;
  const ready = k ? [...k.prepare, ...(place === "web" ? [] : [t.prepare.mobile]), ...want.map((n) => t.prepare[n])] : [];
  const groups = k ? planUsers.filter((u) => users.includes(u)).map((u) => ({ name: t.userNames[u], items: k.screens[u] })) : [];
  const text = k ? [`${t.intro}: ${k.name} (${t.places[place]})`, `${t.first}:`, ...groups.map((g) => `- ${g.name}: ${g.items.join(" · ")}`), ...(want.length ? [`- ${want.map((n) => needs[n]).join(" · ")}`] : []), `${t.later}: ${k.later.join(" · ")}`].join("\n") : "";
  const link = `${contact}#${new URLSearchParams({ type: place === "web" ? "web" : "mobile", needs: want.join(), about: text })}`;
  const copy = async () => { try { await navigator.clipboard.writeText(`${text}\n${t.ready}: ${ready.join(" · ")}`); setSaid(t.copied); } catch { setSaid(t.failed); } };
  return (
    <div className="bf planner"><div className="bf-steps">
      <fieldset><legend>{t.kind}</legend><div className="chips">{planKinds.map((x) => <label key={x}><input type="radio" name="kind" checked={kind === x} onChange={() => { setKind(x); setSaid(""); }} /><span>{t.kinds[x].name}</span></label>)}</div></fieldset>
      <fieldset aria-describedby="users-hint"><legend>{t.users}</legend><p className="hint" id="users-hint">{t.usersHint}</p><div className="chips">{planUsers.map((x) => <label key={x}><input type="checkbox" checked={users.includes(x)} onChange={() => setUsers(flip(planUsers, users, x))} /><span>{t.userNames[x]}</span></label>)}</div></fieldset>
      <fieldset><legend>{t.place}</legend><div className="chips">{(["web", "mobile", "both"] as const).map((x) => <label key={x}><input type="radio" name="place" checked={place === x} onChange={() => setPlace(x)} /><span>{t.places[x]}</span></label>)}</div></fieldset>
      <fieldset aria-describedby="want-hint"><legend>{t.needs}</legend><p className="hint" id="want-hint">{t.needsHint}</p><div className="chips">{needKeys.map((x) => <label key={x}><input type="checkbox" checked={want.includes(x)} onChange={() => setWant(flip(needKeys, want, x))} /><span>{needs[x]}</span></label>)}</div></fieldset>
    </div>
    <aside className="bf-doc" aria-label={t.doc}><div className="paper plan-doc"><h2>{t.doc}</h2>{!k ? <p className="muted">{t.empty}</p> : <>
      <p className="plan-kind">{k.name} · {t.places[place]}</p>
      <h3>{t.first}</h3>{groups.map((g) => <div key={g.name} className="plan-group"><h4>{g.name}</h4><ul className="ticks">{g.items.map((x) => <li key={x}><Icon name="check" />{x}</li>)}</ul></div>)}{want.length > 0 && <ul className="ticks plan-group">{want.map((x) => <li key={x}><Icon name="check" />{needs[x]}</li>)}</ul>}
      <h3>{t.later}</h3><p>{k.later.join(" · ")}</p><h3>{t.ready}</h3><ul className="dots">{ready.map((x) => <li key={x}>{x}</li>)}</ul>
      {near && <p className="plan-near"><span className="muted">{t.near}</span><a className="link" href={near.href}>{near.title}</a></p>}</>}</div>
      {k && <><a className="btn" href={link}>{t.send}</a><button type="button" className="btn ghost" onClick={copy}>{t.copy}</button></>}<p className="bf-msg" role="status">{said}</p><p className="hint">{t.note}</p></aside></div>
  );
}
