import { Picture, Posts, day, length } from "@/components/Parts";
import { Crumbs, Cta } from "@/components/Shell";
import { articles, type Article } from "@/lib/articles";
import { defineSlugPage } from "@/lib/page";
import { articlePage } from "@/lib/pages";
import { serviceHref, serviceKeys } from "@/lib/site";
import type { Locale } from "@/content";
import "@/styles/pages.css";

export const dynamicParams = false;
export const generateStaticParams = () => articles.en.map((a) => ({ slug: a.slug }));
const find = (l: Locale, slug: string) => articles[l].find((a) => a.slug === slug) as Article;

const { generateMetadata, Page } = defineSlugPage((l, slug) => articlePage(l, find(l, slug)), (t, locale, page) => {
  if (page.kind !== "article") return null;
  const a = page.article, b = t.blogPage, s = serviceKeys.includes(a.service) ? a.service : serviceKeys[0];
  return (
    <>
      <div className="read-bar" aria-hidden="true" />
      <article><header className="intro"><div className="wrap narrow"><Crumbs locale={locale} page={page} /><h1>{a.title}</h1><p className="muted">{b.published} <time dateTime={a.date}>{day(a.date, locale)}</time> · {b.minutes} {length(a.minutes, locale)}</p><figure className="cover"><Picture src={a.image} alt="" sizes="(max-width: 760px) 92vw, 760px" height={1000} first /></figure></div></header>
        <div className="wrap read"><nav className="toc" aria-label={b.contents}><details open><summary>{b.contents}</summary><ol>{a.blocks.map((x, i) => x.kind === "h2" && <li key={i}><a href={`#s${i}`} dangerouslySetInnerHTML={{ __html: x.html }} /></li>)}</ol></details></nav><div className="prose">{a.blocks.map((x, i) => {
          if (x.kind === "ul") return <ul key={i}>{x.items.map((h) => <li key={h} dangerouslySetInnerHTML={{ __html: h }} />)}</ul>;
          const H = x.kind; return <H key={i} id={H === "h2" ? `s${i}` : undefined} dangerouslySetInnerHTML={{ __html: x.html }} />;
        })}
          {s && <aside><p className="muted">{b.related}</p><p><a className="link" href={serviceHref(locale, s)}>{t.services[s].name}</a></p><p>{b.relatedText}</p></aside>}</div></div></article>
      <section className="section soft blog-more"><div className="wrap"><div className="head"><h2>{b.more}</h2></div><Posts locale={locale} items={articles[locale].filter((x) => x !== a).slice(0, 3)} /></div></section>
      <Cta locale={locale} />
    </>
  );
});
export { generateMetadata };
export default Page;
