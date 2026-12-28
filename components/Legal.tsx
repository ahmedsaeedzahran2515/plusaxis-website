import type { Locale } from "@/content";
import { company } from "@/content/company";
import type { Legal as Text } from "@/content/types";
import type { PageInfo } from "@/lib/pages";
import { Crumbs } from "./Shell";
export function Legal({ text: p, locale, page }: { text: Text; locale: Locale; page: PageInfo }) {
  return (
    <><section className="intro"><div className="wrap narrow"><Crumbs locale={locale} page={page} /><h1>{p.h1}</h1><p className="lead">{p.lead}</p><p className="muted">{p.updated}</p></div></section>
      <div className="wrap narrow prose">{p.sections.map((s) => <section key={s.title}><h2>{s.title}</h2>{s.text.map((x) => <p key={x}>{x}</p>)}</section>)}
        <p>{company.email ? <>{p.askWith} <a href={`mailto:${company.email}`}><bdi>{company.email}</bdi></a></> : p.askWithout}</p></div></>
  );
}
