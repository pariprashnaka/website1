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
};
