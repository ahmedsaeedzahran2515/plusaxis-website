"use client";
import { useState, type CSSProperties } from "react";
import type { Trials } from "@/content/types";
import { Icon } from "./Icon";
const homes = [{ price: 8.4, rooms: 4, x: 66, y: 34 }, { price: 3.9, rooms: 3, x: 24, y: 28 }, { price: 5.2, rooms: 3, x: 36, y: 68 }, { price: 11, rooms: 5, x: 80, y: 60 }], top = 12;
export function Search({ t }: { t: Trials["search"] }) {
  const [max, setMax] = useState(9), [rooms, setRooms] = useState(0);
  const fits = homes.map((h) => h.price <= max && h.rooms >= rooms), count = fits.filter(Boolean).length;
  return (
    <div className="demo"><div className="demo-phone"><p className="demo-who">{t.filters}</p><div className="demo-screen plain"><div className="demo-body">
      <div><label className="demo-line" htmlFor="trial-max"><strong>{t.budget}</strong><span>{t.upTo} <bdi className="num">{max}</bdi> {t.million}</span></label><input id="trial-max" type="range" min={3} max={top} step={0.5} value={max} aria-valuetext={`${t.upTo} ${max} ${t.million}`} onChange={(e) => setMax(Number(e.target.value))} /></div>
      <fieldset><legend>{t.rooms}</legend><div className="chips">{[0, 3, 4].map((n, i) => <label key={n}><input type="radio" name="trial-rooms" checked={rooms === n} onChange={() => setRooms(n)} /><span>{i ? t.more[i - 1] : t.any}</span></label>)}</div></fieldset>
      <button type="button" className="btn ghost" onClick={() => { setMax(top); setRooms(0); }}>{t.clear}</button></div></div></div>
    <div className="demo-team"><p className="demo-who">{t.results}</p><div className="demo-board homes"><div className="homes-list"><p role="status">{t.found}: <bdi className="num">{count}</bdi></p>
      <ul>{homes.map((h, i) => fits[i] && <li key={h.price}><strong>{t.homes[i]?.name}</strong><span>{t.homes[i]?.area} · <bdi className="num">{h.rooms}</bdi> {t.room}</span><b><bdi className="num">{h.price}</bdi> {t.million}</b></li>)}</ul>{!count && <p>{t.none}</p>}</div>
      <div className="homes-map" role="img" aria-label={t.map}>{homes.map((h, i) => <span key={h.price} className={fits[i] ? "on num" : "num"} style={{ left: `${h.x}%`, top: `${h.y}%` } as CSSProperties}>{h.price}</span>)}</div></div></div></div>
  );
}
const bills = [{ sum: 126000, late: false }, { sum: 18750, late: true }, { sum: 64300, late: false }, { sum: 9400, late: true }], bank = 842600;
export function Money({ t }: { t: Trials["money"] }) {
  const [paid, setPaid] = useState<number[]>([]);
  const got = paid.reduce((a, i) => a + (bills[i]?.sum ?? 0), 0), owed = bills.reduce((a, b) => a + b.sum, 0) - got;
  const cash = (n: number) => <><bdi className="num">{n.toLocaleString("en")}</bdi> {t.currency}</>;
  return (
    <div className="demo"><div className="demo-phone"><p className="demo-who">{t.owner}</p><div className="demo-screen plain"><div className="demo-body purse" role="status">
      <p>{t.bank}</p><strong key={got}>{cash(bank + got)}</strong><p>{t.collect}</p><b>{cash(owed)}</b><span className="purse-bar" aria-hidden="true"><i style={{ transform: `scaleX(${got / (got + owed)})` }} /></span>{owed === 0 && <p className="demo-line"><span>{t.all}</span><Icon name="check" /></p>}</div></div></div>
    <div className="demo-team"><p className="demo-who">{t.team}</p><div className="demo-board"><table className="bills"><thead><tr>{[t.client, t.sum, t.state].map((h) => <th scope="col" key={h}>{h}</th>)}<td /></tr></thead>
      <tbody>{bills.map((b, i) => { const done = paid.includes(i), k = done ? "paid" : b.late ? "late" : "due"; return <tr key={b.sum}><th scope="row">{t.clients[i]}</th><td>{cash(b.sum)}</td><td><span className={k}>{t.states[k]}</span></td><td><button type="button" onClick={() => setPaid(done ? paid.filter((x) => x !== i) : [...paid, i])}>{done ? t.undo : t.pay}<span className="sr"> {t.clients[i]}</span></button></td></tr>; })}</tbody></table></div></div></div>
  );
}
