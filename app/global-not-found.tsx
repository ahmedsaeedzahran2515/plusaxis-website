import type { Metadata } from "next";
import { Choose } from "@/components/Choose";
import { en } from "@/content/en";
import "@/styles/tokens.css";
import "@/styles/base.css";
export const metadata: Metadata = { title: en.notFound.metaTitle, robots: { index: false } };
export default function NotFound() { return <html lang="en" dir="ltr"><body><Choose lost /></body></html>; }
