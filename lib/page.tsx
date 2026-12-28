import type { Metadata } from "next";
import type { ReactNode } from "react";
import { content, type Content, type Locale, type StaticKey } from "@/content";
import { Shell } from "@/components/Shell";
import { staticPage, type PageInfo } from "./pages";
import { pageMetadata } from "./seo";

type Props = { params: Promise<{ locale: string; slug?: string }> };

/** Gives a page its metadata, shell and typed content. `find` turns the address into a page. */
function build(find: (l: Locale, slug: string) => PageInfo, render: (t: Content, locale: Locale, page: PageInfo) => ReactNode) {
  const at = async (params: Props["params"]) => { const { locale, slug = "" } = await params; return [locale as Locale, find(locale as Locale, slug)] as const; };
  return {
    generateMetadata: async ({ params }: Props): Promise<Metadata> => pageMetadata(...(await at(params))),
    Page: async ({ params }: Props) => {
      const [locale, page] = await at(params);
      return <Shell locale={locale} page={page}>{render(content[locale], locale, page)}</Shell>;
    },
  };
}
export const definePage = (key: StaticKey, render: Parameters<typeof build>[1]) => build((l) => staticPage(l, key), render);
export const defineSlugPage = build;
