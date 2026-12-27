import type { Viewport } from "next";
import type { ReactNode } from "react";
import { content, locales, type Locale } from "@/content";
import { FontPreload } from "@/components/FontPreload";
import "@/styles/tokens.css";
import "@/styles/base.css";

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));
export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light", width: "device-width", initialScale: 1 };

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  return (<html lang={locale} dir={content[locale].dir}><head><FontPreload locale={locale} /></head><body>{children}</body></html>);
}
