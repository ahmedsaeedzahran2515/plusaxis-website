import type { MetadataRoute } from "next";
import { en } from "@/content/en";
export const dynamic = "force-static";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "PlusAxis", short_name: "PlusAxis", description: en.meta.home.description, start_url: "/", display: "browser", background_color: "#ffffff", theme_color: "#ffffff",
    icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png" }, { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }] };
}
