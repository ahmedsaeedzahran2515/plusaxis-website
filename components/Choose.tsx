import { content, locales } from "@/content";
import { Logo } from "./Logo";
/** Language choice for the two addresses that belong to no language: "/" without the redirect, and the root 404. */
export function Choose({ lost }: { lost?: boolean }) {
  return (
    <main className="wrap" style={{ minHeight: "100svh", display: "grid", alignContent: "center", gap: "var(--s-8)" }}>
      <div style={{ maxWidth: "26rem" }}><Logo /></div><h1 className="sr">PlusAxis</h1>
      {locales.map((l) => (
        <p key={l} lang={l} dir={content[l].dir}>{lost && <span style={{ display: "block" }}>{content[l].notFound.title}</span>}<a className="link" hrefLang={l} href={`/${l}`}>{lost ? content[l].notFound.back : content[l].langName}</a></p>
      ))}
    </main>
  );
}
