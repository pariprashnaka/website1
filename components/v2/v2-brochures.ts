// One entry per product that has a downloadable brochure.
// Files live in public/brochures/ (built by scripts/brochures/build.js).
export type Brochure = { file: string; cover: string; pages: number; inside: string[] };

export const BROCHURES: Record<string, Brochure> = {
  "sf-lims": {
    file: "/brochures/sf-lims-brochure.pdf",
    cover: "/brochures/sf-lims-cover.webp",
    pages: 4,
    inside: [
      "How SF-LIMS runs a lab, from registration to report",
      "The patient journey, screen by screen",
      "All 15 features, including analyzer integration",
      "Plans and pricing",
    ],
  },
  "sfhms": {
    file: "/brochures/sfhms-brochure.pdf",
    cover: "/brochures/sfhms-cover.webp",
    pages: 3,
    inside: [
      "What SF-HMS does, from booking to billing",
      "The everyday problem and how it is solved",
      "Every feature included",
    ],
  },
  "sf-inventory-system": {
    file: "/brochures/sf-inventory-system-brochure.pdf",
    cover: "/brochures/sf-inventory-system-cover.webp",
    pages: 3,
    inside: [
      "How SF-Inventory System runs stock, sales and GST",
      "The everyday problem and how it is solved",
      "The screens, one by one",
    ],
  },
  "smart-cafe-platform": {
    file: "/brochures/smart-cafe-platform-brochure.pdf",
    cover: "/brochures/smart-cafe-platform-cover.webp",
    pages: 3,
    inside: [
      "How SF-Café Platform runs a café",
      "The everyday problem and how it is solved",
      "The guest and staff screens",
    ],
  },
};
