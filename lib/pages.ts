import { content } from "../content/index.ts";
import { staticPages, type Locale, type Meta, type ServiceKey, type StaticKey } from "../content/types.ts";
import { articles, type Article } from "./articles.ts";
import { projects, type Project } from "./projects.ts";
import { paths, serviceKeys, serviceSlugs } from "./site.ts";

/** Every page of the site. Metadata, sitemap, share images and tests all read this list. */
export type PageInfo = Meta & {
  /** Also the name of the share image. */
  id: string;
  /** Address without the language. */
  path: string;
  name: string;
  h1: string;
} & ({ kind: "static"; key: StaticKey } | { kind: "service"; key: ServiceKey } | { kind: "project"; project: Project } | { kind: "article"; article: Article });

export function staticPage(l: Locale, key: StaticKey): PageInfo {
  const t = content[l];
  const h1 = { home: t.home.h1, services: t.servicesPage.h1, work: t.workPage.h1, plan: t.plan.h1, blog: t.blogPage.h1, about: t.about.h1, contact: t.contactPage.h1, privacy: t.privacy.h1, terms: t.terms.h1 }[key];
  return { kind: "static", key, id: key, path: paths[key], name: t.common.links[key], h1, ...t.meta[key] };
}
export function servicePage(l: Locale, key: ServiceKey): PageInfo {
  const s = content[l].services[key];
  return { kind: "service", key, id: `service-${key}`, path: `/services/${serviceSlugs[key]}`, name: s.name, h1: s.h1, ...s.meta };
}
export function projectPage(l: Locale, project: Project): PageInfo {
  const title = project.title[l], tail = project.kind === "product" ? { en: "product", ar: "منتج" }[l] : project.kind === "concept" ? { en: "concept", ar: "نموذج تصوري" }[l] : { en: "case study", ar: "دراسة حالة" }[l];
  return { kind: "project", project, id: `work-${project.slug}`, path: `/work/${project.slug}`, name: title, h1: title, title: `${title}: ${tail} | PlusAxis`, description: project.summary[l] };
}
export function articlePage(_: Locale, article: Article): PageInfo {
  return { kind: "article", article, id: `blog-${article.slug}`, path: `/blog/${article.slug}`, name: article.title, h1: article.title, title: article.seo, description: article.description };
}
export const allPages = (l: Locale): PageInfo[] => [
  ...staticPages.map((k) => staticPage(l, k)), ...serviceKeys.map((k) => servicePage(l, k)),
  ...projects.map((p) => projectPage(l, p)), ...articles[l].map((a) => articlePage(l, a)),
];
/** The pages above this one, for breadcrumbs. */
export function trail(l: Locale, p: PageInfo): PageInfo[] {
  if (p.kind === "static") return p.key === "home" ? [] : [staticPage(l, "home")];
  return [staticPage(l, "home"), staticPage(l, p.kind === "service" ? "services" : p.kind === "project" ? "work" : "blog")];
}
