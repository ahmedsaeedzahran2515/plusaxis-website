"use client";
/** A plain link that also remembers the choice, so "/" opens in that language next time. */
export function LangLink({ to, href, label }: { to: string; href: string; label: string }) {
  return (
    <a className="lang" href={href} lang={to} hrefLang={to} onClick={() => { document.cookie = `lang=${to}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`; }}>{label}</a>
  );
}
