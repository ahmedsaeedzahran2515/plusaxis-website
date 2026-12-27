import { ar } from "./ar.ts";
import { en } from "./en.ts";
import type { Content, Locale } from "./types";

/** Adding a language: add it to Locale in types.ts, write its file, and list it here. */
export const content: Record<Locale, Content> = { en, ar };
export const locales = Object.keys(content) as Locale[];
export const defaultLocale: Locale = "en";
export type { Content, Locale, StaticKey, ServiceKey } from "./types";
