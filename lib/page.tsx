import type { Metadata } from "next";
import type { ReactNode } from "react";
import { content, type Content, type Locale, type PageKey } from "@/content";
import { Shell } from "@/components/Shell";
import { pageMetadata } from "./seo";

type Props = { params: Promise<{ locale: string }> };

/** Gives each page its metadata, shell and typed content from one line. */
export function definePage(page: PageKey, render: (t: Content, locale: Locale) => ReactNode) {
  return {
    generateMetadata: async ({ params }: Props): Promise<Metadata> => pageMetadata((await params).locale as Locale, page),
    Page: async ({ params }: Props) => {
      const locale = (await params).locale as Locale;
      return <Shell locale={locale} page={page}>{render(content[locale], locale)}</Shell>;
    },
  };
}
