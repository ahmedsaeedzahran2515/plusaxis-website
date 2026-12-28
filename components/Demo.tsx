"use client";
import { useState } from "react";
import type { Stories } from "@/content/types";
import { Icon } from "./Icon";
/** A small working product: the visitor orders on the phone, runs the order from the team screen, and sees both sides change. Nothing leaves the page. */
const price = 145, start = 12, last = 4;
export function Demo({ t }: { t: Stories["demo"] }) {
  const [step, setStep] = useState(0), [n, setN] = useState(1);
  const money = (x: number) => <bdi className="num">{x.toLocaleString("en")} USD</bdi>;
  const stock = step > 0 ? start - n : start, rows = [{ id: "A-318", name: t.others[0], sum: 890, at: 2 }, { id: "A-317", name: t.others[1], sum: 420, at: 3 }];
  const log = t.log.slice(0, step === 0 ? 0 : step + 2);
  return (
    <div className="demo">
      <div className="demo-phone"><p className="demo-who">{t.customer}</p>
        <div className="demo-screen">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="demo-pic"><img src="/renders/chair.webp" width={480} height={464} alt="" loading="lazy" /></div>
          {step === 0 ? <div className="demo-body"><div className="demo-line"><strong>{t.product}</strong>{money(price)}</div>
            <div className="demo-line"><span id="demo-n">{t.quantity}</span><div className="demo-n" role="group" aria-labelledby="demo-n"><button type="button" aria-label={t.less} disabled={n === 1} onClick={() => setN(n - 1)}><Icon name="minus" /></button><output className="num">{n}</output><button type="button" aria-label={t.more} disabled={n === 5} onClick={() => setN(n + 1)}><Icon name="plus" /></button></div></div>
            <button type="button" className="btn" onClick={() => setStep(1)}>{t.order} · {money(price * n)}</button></div>
          : <div className="demo-body"><div className="demo-line"><strong>{t.phone[step - 1]}</strong><bdi className="num">A-319</bdi></div>
            <ol className="demo-bar" aria-label={t.progress}>{t.states.map((s, i) => <li key={s} className={i < step ? "on" : undefined} aria-current={i === step - 1 ? "step" : undefined}><span>{s}</span></li>)}</ol><p>{t.phoneText[step - 1]}</p></div>}
        </div></div>
      <div className="demo-team"><p className="demo-who">{t.team}</p>
        <div className="demo-board">
          <dl><div><dt>{t.stock}</dt><dd className="num" key={stock}>{stock}</dd></div><div><dt>{t.invoices}</dt><dd className="num" key={`i${step > 0}`}>{step > 0 ? 7 : 6}</dd></div><div><dt>{t.sales}</dt><dd key={`s${step > 0}`}>{money(2160 + (step > 0 ? price * n : 0))}</dd></div></dl>
          <ul className="demo-rows">
            {step > 0 && <li className="new"><bdi className="num">A-319</bdi><span>{t.product}{n > 1 && <bdi className="num"> × {n}</bdi>}</span><em data-at={step}>{t.states[step - 1]}</em>
              {step < last ? <button type="button" className="btn" onClick={() => setStep(step + 1)}>{t.next[step - 1]}</button> : <button type="button" className="btn ghost" onClick={() => { setStep(0); setN(1); }}>{t.again}</button>}</li>}
            {rows.map((r) => <li key={r.id}><bdi className="num">{r.id}</bdi><span>{r.name}</span><em data-at={r.at}>{t.states[r.at - 1]}</em>{money(r.sum)}</li>)}
          </ul>
          <div className="demo-log"><h3>{t.logTitle}</h3><div role="status"><ul>{log.length ? log.map((x) => <li key={x}><Icon name="check" />{x}</li>) : <li className="wait-line">{t.logEmpty}</li>}</ul></div></div>
        </div></div>
    </div>
  );
}
