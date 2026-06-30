import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Leï Empire — Packaging2Luxe",
    short_name: "Leï Empire",
    description: "Packaging tout genre à prix grossiste, Cotonou, Bénin.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ff914d",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
