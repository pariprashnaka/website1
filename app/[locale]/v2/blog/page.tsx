import type { Metadata } from "next";
import V2BlogBook from "@/components/v2/V2BlogBook";
import { getAllPostsMeta } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog — SystemFriendly Labs",
  description:
    "Practical writing on AI, automation, ERP and building software that fits how a business actually runs.",
  alternates: { canonical: "/blog" },
};

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

export default function V2BlogPage() {
  const posts = getAllPostsMeta().map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description,
    dateLabel: fmt(p.date),
    readingTime: p.readingTime,
    tags: p.tags,
    image: p.image,
    imageAlt: p.imageAlt,
  }));

  return (
    <main>
      <h1 className="v2-sr">Notes from the build: articles on AI, automation, ERP and business software</h1>
      <V2BlogBook posts={posts} />
    </main>
  );
}
