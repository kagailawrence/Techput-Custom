import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Techput",
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#3C50E0",
    lang: "en-KE",
    icons: [
      {
        src: "/images/logo/techput-icon.png",
        sizes: "256x256",
        type: "image/png",
      },
    ],
  };
}
