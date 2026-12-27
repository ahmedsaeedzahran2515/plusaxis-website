/** "/" sends each visitor to their language: the remembered choice first, then the browser's, then English. */
const supported = ["en", "ar"];

export function chooseLocale(cookie: string, accept: string): string {
  const saved = /(?:^|;\s*)lang=([a-z]{2})(?:;|$)/.exec(cookie)?.[1];
  if (saved && supported.includes(saved)) return saved;
  const ranked = accept
    .split(",")
    .map((part) => {
      const [tag = "", ...rest] = part.trim().toLowerCase().split(";");
      const q = rest.map((r) => /^\s*q=([\d.]+)/.exec(r)?.[1]).find(Boolean);
      return { lang: tag.split("-")[0] ?? "", q: q ? Number(q) : 1 };
    })
    .filter((l) => l.q > 0)
    .sort((a, b) => b.q - a.q);
  return ranked.find((l) => supported.includes(l.lang))?.lang ?? "en";
}

export const onRequest = ({ request }: { request: Request }) =>
  new Response(null, {
    status: 302,
    headers: {
      Location: `/${chooseLocale(request.headers.get("cookie") ?? "", request.headers.get("accept-language") ?? "")}`,
      Vary: "Accept-Language, Cookie",
      "Cache-Control": "private, no-store",
    },
  });
