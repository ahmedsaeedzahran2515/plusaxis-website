import type { Metadata } from "next";
import { Choose } from "@/components/Choose";
import { en } from "@/content/en";
export const metadata: Metadata = { title: "PlusAxis", description: en.meta.home.description, robots: { index: false, follow: true } };
export default function Page() { return <Choose />; }
