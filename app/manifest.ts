import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "RisikoTek | Financial Crime Intelligence",
    short_name: "RisikoTek",
    description: "Financial crime intelligence, investigation software and specialist services.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#123D65",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
