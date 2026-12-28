"use client";
import dynamic from "next/dynamic";
import type { Stories, Trials } from "@/content/types";
import type { TrialKind } from "@/lib/projects";
/** Picks the interactive example of a project. Each one is a separate file, so a page downloads only its own. */
const Demo = dynamic(() => import("./Demo").then((m) => m.Demo)), Booking = dynamic(() => import("./Trials").then((m) => m.Booking)), Kitchen = dynamic(() => import("./Trials").then((m) => m.Kitchen));
const Search = dynamic(() => import("./TrialsMore").then((m) => m.Search)), Money = dynamic(() => import("./TrialsMore").then((m) => m.Money));
export function Trial({ kind, t, store }: { kind: TrialKind; t: Trials; store: Stories["demo"] }) {
  switch (kind) {
    case "store": return <Demo t={store} />;
    case "clinic": return <Booking t={t.booking} />;
    case "restaurant": return <Kitchen t={t.kitchen} />;
    case "property": return <Search t={t.search} />;
    case "finance": return <Money t={t.money} />;
  }
}
