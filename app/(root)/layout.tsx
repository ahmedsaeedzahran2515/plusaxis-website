import type { ReactNode } from "react";
import { FontPreload } from "@/components/FontPreload";
import "@/styles/tokens.css";
import "@/styles/base.css";
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en" dir="ltr"><head><FontPreload locale="en" /></head><body>{children}</body></html>;
}
