/** Chapters of the blog "book", derived from post tags (first match wins; unmatched go to the last chapter). */
export const CHAPTERS: { name: string; tags: string[] }[] = [
  { name: "Compliance & money", tags: ["GST & Tax", "Compliance", "Finance", "UPI", "Payments", "HR & Payroll", "India"] },
  { name: "Security & trust", tags: ["Security"] },
  { name: "AI, explained", tags: ["AI Solutions"] },
  { name: "Buying software", tags: ["SaaS Development", "Web Development", "Cloud Engineering", "Business"] },
  { name: "Running operations", tags: [] },
];
export const chapterOf = (tags: string[]) => CHAPTERS.find((c) => c.tags.some((t) => tags.includes(t)))?.name ?? CHAPTERS[CHAPTERS.length - 1].name;
