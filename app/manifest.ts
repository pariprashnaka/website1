import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "SystemFriendly Labs",
    short_name: "SystemFriendly",
    description: "Operations, reimagined. One platform for the industries that keep the world running.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#1a0e06",
    theme_color: "#1a0e06",
    categories: ["business", "productivity"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Book a demo", url: "/contact", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Products", url: "/products", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
