/** Video backgrounds available per product slug (files live in /public/videos). */
const VIDEOS: Record<string, string> = {
  "sf-inventory": "/videos/inventory-web.mp4",
  "sf-lims": "/videos/lims-web.mp4",
  "sf-hms": "/videos/hms-web.mp4",
  "sf-cafe": "/videos/cafe-web.mp4",
  "sf-hrms": "/videos/hrms-product-web.mp4",
  "sf-agriculture": "/videos/agri-web.mp4",
  "sf-drone": "/videos/drone-web.mp4",
};

export const productVideo = (slug: string): string | null => VIDEOS[slug] ?? null;
