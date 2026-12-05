import { NextResponse } from "next/server";
import { getAllPostsMeta, getPostBySlug } from "@/lib/blog";

export const dynamicParams = false;
export function generateStaticParams() {
  return getAllPostsMeta().map((p) => ({ slug: p.slug }));
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getPostBySlug(slug);
  if (!p) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json({ title: p.title, description: p.description, date: p.date, author: p.author, readingTime: p.readingTime, html: p.contentHtml, image: p.image, imageAlt: p.imageAlt, tags: p.tags, charts: p.charts });
}
