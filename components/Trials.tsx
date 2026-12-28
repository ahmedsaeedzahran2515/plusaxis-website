"use client";
import { useState } from "react";
import type { Trials } from "@/content/types";
import { Icon } from "./Icon";
/** Interactive examples for project pages. Two screens share one state, as the real product would. */
const times = ["09:30", "10:00", "10:30", "11:30", "12:00", "13:30"], busy = [["10:00", "12:00"], ["09:30", "11:30", "12:00"], ["10:30", "13:30"]];
export function Booking({ t }: { t: Trials["booking"] }) {
  const [doc, setDoc] = useState(0), [time, setTime] = useState(""), [done, setDone] = useState(false);
  return (
    <div className="demo"><div className="demo-phone"><p className="demo-who">{t.patient}</p><div className="demo-screen plain">
      {done ? <div className="demo-body done" role="status"><Icon name="check" /><strong>{t.booked}</strong><p>{t.doctors[doc]} · <bdi className="num">{time}</bdi></p><p>{t.reminder}</p><button type="button" className="btn ghost" onClick={() => { setDone(false); setTime(""); }}>{t.change}</button></div>
      : <div className="demo-body"><fieldset><legend>{t.doctor}</legend><div className="chips">{t.doctors.map((d, i) => <label key={d}><input type="radio" name="trial-doctor" checked={doc === i} onChange={() => { setDoc(i); setTime(""); }} /><span>{d}</span></label>)}</div></fieldset>
        <fieldset><legend>{t.time}</legend><div className="chips three">{times.map((x) => <label key={x}><input type="radio" name="trial-time" disabled={busy[doc]?.includes(x)} checked={time === x} onChange={() => setTime(x)} /><span className="num">{x}</span></label>)}</div></fieldset>
        <button type="button" className="btn" disabled={!time} onClick={() => setDone(true)}>{t.confirm}</button><p className="small">{t.state}</p></div>}
    </div></div>
    <div className="demo-team"><p className="demo-who">{t.desk}</p><div className="demo-board"><table className="slots"><thead><tr><th scope="col">{t.hour}</th>{t.doctors.map((d) => <th scope="col" key={d}>{d}</th>)}</tr></thead>
      <tbody>{times.map((x) => <tr key={x}><th scope="row" className="num">{x}</th>{t.doctors.map((d, i) => { const mine = i === doc && x === time, taken = busy[i]?.includes(x); return <td key={d}><span className={mine ? (done ? "mine" : "hold") : taken ? "taken" : undefined}>{mine && done ? t.you : taken ? t.taken : t.free}</span></td>; })}</tr>)}</tbody></table></div></div></div>
  );
}
interface Ticket { id: number; dish: number; at: number }
const first: Ticket[] = [{ id: 316, dish: 1, at: 1 }, { id: 317, dish: 2, at: 0 }, { id: 314, dish: 0, at: 2 }], mine = 319;
export function Kitchen({ t }: { t: Trials["kitchen"] }) {
  const [dish, setDish] = useState(0), [list, setList] = useState(first), [sent, setSent] = useState(false);
  const own = list.find((x) => x.id === mine), move = (id: number) => setList((l) => l.flatMap((x) => (x.id !== id ? [x] : x.at === 3 ? [] : [{ ...x, at: x.at + 1 }])));
  return (
    <div className="demo"><div className="demo-phone"><p className="demo-who">{t.guest}</p><div className="demo-screen plain">
      {sent ? <div className="demo-body" role="status"><div className="demo-line"><strong>{t.status[own ? own.at : 4]}</strong><bdi className="num">#{mine}</bdi></div>
        <ol className="demo-bar">{t.columns.map((c, i) => <li key={c} className={!own || i <= own.at ? "on" : undefined}><span>{c}</span></li>)}</ol><p>{t.dishes[dish]}</p>{!own && <button type="button" className="btn ghost" onClick={() => { setSent(false); setList(first); }}>{t.again}</button>}</div>
      : <div className="demo-body"><fieldset><legend>{t.pick}</legend><div className="chips one">{t.dishes.map((d, i) => <label key={d}><input type="radio" name="trial-dish" checked={dish === i} onChange={() => setDish(i)} /><span>{d}</span></label>)}</div></fieldset><button type="button" className="btn" onClick={() => { setSent(true); setList((l) => [{ id: mine, dish, at: 0 }, ...l]); }}>{t.order}</button></div>}
    </div></div>
    <div className="demo-team"><p className="demo-who">{t.screen}</p><div className="demo-board dark kitchen">{t.columns.map((c, i) => { const here = list.filter((x) => x.at === i); return (
      <section key={c}><h3>{c}<bdi className="num">{here.length}</bdi></h3><ul>{here.length ? here.map((x) => <li key={x.id} className={x.id === mine ? "mine" : undefined}><p><bdi className="num">#{x.id}</bdi>{x.id === mine && <em>{t.yours}</em>}</p><strong>{t.dishes[x.dish]}</strong><button type="button" onClick={() => move(x.id)}>{t.next[i]}<span className="sr"> #{x.id}</span></button></li>) : <li className="none">{t.empty}</li>}</ul></section>); })}</div></div></div>
  );
}
