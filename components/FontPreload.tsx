import { preload } from "react-dom";
import type { Locale } from "@/content";
const files: Record<Locale, string[]> = { en: ["jakarta", "inter"], ar: ["alexandria", "plex-arabic-400"] };
export function FontPreload({ locale }: { locale: Locale }) {
  for (const f of files[locale]) preload(`/fonts/${f}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return null;
}
