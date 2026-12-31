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
  "sf-hms": {
    file: "/brochures/sf-hms-brochure.pdf",
    cover: "/brochures/sf-hms-cover.webp",
    pages: 3,
    inside: [
      "What SF-HMS does, from booking to billing",
      "The everyday problem and how it is solved",
      "Every feature included",
    ],
  },
  "sf-inventory": {
    file: "/brochures/sf-inventory-brochure.pdf",
    cover: "/brochures/sf-inventory-cover.webp",
    pages: 3,
    inside: [
      "How SF-Inventory System runs stock, sales and GST",
      "The everyday problem and how it is solved",
      "The screens, one by one",
    ],
  },
  "sf-cafe": {
    file: "/brochures/sf-cafe-brochure.pdf",
    cover: "/brochures/sf-cafe-cover.webp",
    pages: 3,
    inside: [
      "How SF-Café Platform runs a café",
      "The everyday problem and how it is solved",
      "The guest and staff screens",
    ],
  },
};
