import { company } from "@/content/company";
/** The supplied files, unchanged: white ink on dark grounds, dark ink on light ones. */
export function Logo({ on = "dark", alt = company.name, lazy }: { on?: "dark" | "light"; alt?: string; lazy?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/brand/logo-on-${on}.svg`} width={963} height={184} alt={alt} loading={lazy ? "lazy" : undefined} />;
}
