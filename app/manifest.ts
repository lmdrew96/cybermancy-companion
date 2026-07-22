import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MATR1X 0VERL0AD: CYBERMANCY Companion",
    short_name: "0VERL0AD",
    description:
      "Table-side companion for MATR1X 0VERL0AD: CYBERMANCY — royal health/firewall tracker, campaign progress, deck-build guides, and rules reference.",
    start_url: "/",
    display: "standalone",
    background_color: "#112250",
    theme_color: "#112250",
    orientation: "portrait",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/icon-maskable-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
