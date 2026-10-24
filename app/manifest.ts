import type { MetadataRoute } from "next";
import { SITE } from "@/lib/content";
import { DESCRIPTION } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name, short_name: SITE.shortName, description: DESCRIPTION.en, start_url: "/", display: "standalone",
    background_color: "#F5F0E6", theme_color: "#183D32", lang: "en-IN",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
