import { Posts } from "@/components/Parts";
import { Crumbs, Cta } from "@/components/Shell";
import { articles } from "@/lib/articles";
import { definePage } from "@/lib/page";
import "@/styles/pages.css";

const { generateMetadata, Page } = definePage("blog", (t, locale, page) => (
  <>
    <section className="intro"><div className="wrap"><Crumbs locale={locale} page={page} /><h1>{t.blogPage.h1}</h1><p className="lead">{t.blogPage.lead}</p></div></section>
    <section className="section tight"><div className="wrap post-list"><Posts locale={locale} items={articles[locale]} level={2} /></div></section>
    <Cta locale={locale} />
  </>
));
export { generateMetadata };
export default Page;
