import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { allServices, type Locale, type ServiceKey } from "../content/types.ts";

export type Block = { kind: "h2" | "h3" | "p"; html: string } | { kind: "ul"; items: string[] };
export interface Article { slug: string; title: string; seo: string; description: string; date: string; service: ServiceKey; image: string; minutes: number; blocks: Block[] }

const folder = join(process.cwd(), "content/articles");
const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** Articles use a small part of Markdown: ## and ### headings, paragraphs, "- " lists, **bold** and [links](/address). */
const inline = (s: string) => escape(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\[([^\]]+)\]\(((?:https:\/\/|\/)[^)\s]*)\)/g, '<a href="$2">$1</a>');

function read(file: string): Article {
  const [, head = "", body = ""] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(readFileSync(join(folder, file), "utf8").replace(/\r/g, "")) ?? [];
  const f = Object.fromEntries(head.split("\n").map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]));
  for (const k of ["title", "seo", "description", "date", "service", "image"]) if (!f[k]) throw new Error(`content/articles/${file}: "${k}" is missing`);
  if (!allServices.includes(f.service as ServiceKey)) throw new Error(`content/articles/${file}: unknown service "${f.service}"`);
  const blocks = body.trim().split(/\n{2,}/).map((b): Block => {
    if (b.startsWith("### ")) return { kind: "h3", html: inline(b.slice(4)) };
    if (b.startsWith("## ")) return { kind: "h2", html: inline(b.slice(3)) };
    if (b.startsWith("- ")) return { kind: "ul", items: b.split("\n").map((x) => inline(x.replace(/^- /, ""))) };
    return { kind: "p", html: inline(b.replace(/\n/g, " ")) };
  });
  return { slug: file.replace(/\.\w+\.md$/, ""), title: f.title!, seo: f.seo!, description: f.description!, date: f.date!, service: f.service as ServiceKey, image: f.image!, minutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)), blocks };
}
const all = (l: Locale) => readdirSync(folder).filter((f) => f.endsWith(`.${l}.md`)).map(read).sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));
export const articles: Record<Locale, Article[]> = { en: all("en"), ar: all("ar") };
if (articles.en.map((a) => a.slug).join() !== articles.ar.map((a) => a.slug).join()) throw new Error("content/articles: every article needs an .en.md and an .ar.md file with the same name and date");
