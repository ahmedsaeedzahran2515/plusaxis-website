import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { company } from "../content/company.ts";
import { allServices, type Locale, type ServiceKey } from "../content/types.ts";

type Text = Record<Locale, string>;
type List = Record<Locale, string[]>;
interface Picture { src: string | Text; type: "screen" | "phone"; alt: Text }
/** One file in content/projects. The file name is the page address. See "Add a project" in the README. */
interface ProjectFile {
  /** client: made for someone. product: our own, live at `url`. concept: a design only. */
  kind: "client" | "product" | "concept";
  /** Client projects only: true once the client has agreed to appear. The build stops without it. */
  allowed?: boolean;
  client?: string; url?: string; result?: Text;
  /** Words for the link to `url`, a second link, and a line the visitor should know before opening it. */
  visit?: Text; also?: { url: string; label: Text }; note?: Text;
  order: number; tint: string; services: ServiceKey[]; tech: string[];
  title: Text; industry: Text; summary: Text; challenge: List; solution: List; features: List;
  images: Picture[];
}
export interface Shot { src: string; small: string | null; width: number; height: number; type: "screen" | "phone"; alt: string }
export interface Project extends Omit<ProjectFile, "images"> {
  slug: string; images: Record<Locale, Shot[]>;
  /** Found by name in public/work/<slug>: cover-en.webp and wire-en.webp, or cover.webp for both languages. */
  cover: Record<Locale, Shot | null>; wire: Record<Locale, Shot | null>;
}

const folder = join(process.cwd(), "content/projects"), pub = join(process.cwd(), "public"), langs: Locale[] = ["en", "ar"];

async function shot(slug: string, p: Picture, l: Locale): Promise<Shot> {
  const src = typeof p.src === "string" ? p.src : p.src[l], file = join(pub, src);
  if (!existsSync(file)) throw new Error(`content/projects/${slug}.json: picture not found, public${src}`);
  if (!p.alt?.[l]) throw new Error(`content/projects/${slug}.json: "alt" is missing in ${l} for ${src}`);
  const { width = 0, height = 0 } = await sharp(file).metadata();
  const small = src.replace(/\.\w+$/, "-small.webp");
  return { src, small: existsSync(join(pub, small)) ? small : null, width, height, type: p.type, alt: p.alt[l] };
}
async function extra(slug: string, name: string, l: Locale, alt: string): Promise<Shot | null> {
  const src = [`/work/${slug}/${name}-${l}.webp`, `/work/${slug}/${name}.webp`].find((f) => existsSync(join(pub, f)));
  return src ? shot(slug, { src, type: "screen", alt: { en: alt, ar: alt } }, l) : null;
}
const order: ProjectFile["kind"][] = ["client", "product", "concept"];
async function load(slug: string): Promise<Project> {
  const p = JSON.parse(readFileSync(join(folder, `${slug}.json`), "utf8")) as ProjectFile;
  const stop = (why: string): never => { throw new Error(`content/projects/${slug}.json: ${why}`); };
  if (!order.includes(p.kind)) stop('"kind" must be "client", "product" or "concept"');
  if (p.kind === "product" && !p.url) stop('a product needs the "url" where it is live');
  if (p.kind === "client" && p.allowed !== true) stop('a client project needs "allowed": true, after the client agrees');
  if (p.kind !== "client" && (p.client || p.result)) stop("only a client project can have a client or a result");
  for (const k of ["title", "industry", "summary", "challenge", "solution", "features"] as const) for (const l of langs) if (!p[k]?.[l]?.length) stop(`"${k}" is missing in ${l}`);
  if (!p.images?.length) stop('add at least one picture in "images"');
  p.services.forEach((s) => { if (!allServices.includes(s)) stop(`unknown service "${s}"`); });
  const [en, ar] = await Promise.all(langs.map((l) => Promise.all(p.images.map((i) => shot(slug, i, l)))));
  const both = async (name: string) => { const [e, a] = await Promise.all(langs.map((l) => extra(slug, name, l, p.title[l]))); return { en: e ?? null, ar: a ?? null }; };
  const [cover, wire] = await Promise.all([both("cover"), both("wire")]);
  return { ...p, slug, cover, wire, services: p.services.filter((s) => company.services.includes(s)), images: { en: en!, ar: ar! } };
}
/** Client work first, then our products, then the order each file asks for. */
export const projects: Project[] = (await Promise.all(readdirSync(folder).filter((f) => f.endsWith(".json")).map((f) => load(f.slice(0, -5)))))
  .sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind) || a.order - b.order);
export const hasClientWork = projects.some((p) => p.kind === "client");
/** Projects whose page has an interactive example. */
export const trialKinds = ["store", "clinic", "restaurant", "property", "finance"] as const;
export type TrialKind = (typeof trialKinds)[number];
export const trialOf = (p: Project) => p.slug.replace("-concept", "") as TrialKind;
export const hasTrial = (p: Project) => p.kind === "concept" && trialKinds.includes(trialOf(p));
export const projectFor = (service: ServiceKey) => projects.filter((p) => p.services.includes(service));

/** The picture that stands for a service. Services without their own use a project cover. */
const stand: Partial<Record<ServiceKey, string>> = { custom: "warehouse-concept", store: "store-concept", support: "delivery-concept" };
export function pictureFor(service: ServiceKey, l: Locale, alt: string): { src: string; small: string; alt: string } {
  const p = stand[service], base = p ? `/work/${p}/cover-${l}` : `/renders/${service}-${l}`;
  return { src: `${base}.webp`, small: `${base}-small.webp`, alt };
}
