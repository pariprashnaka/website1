import { TOOLS } from "@/components/v2/v2-tools";
import type { MetadataRoute } from "next";
import { getAllPostsMeta } from "@/lib/blog";
import { caseStudies, products, services } from "@/lib/content";
import { BUSINESS_TYPES } from "@/components/v2/v2-business-types";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://systemfriendly.com";

  const staticRoutes: { route: string; changeFrequency: "daily" | "weekly" | "monthly"; priority: number }[] = [
    { route: "",              changeFrequency: "daily",   priority: 1.0 },
    { route: "/services",    changeFrequency: "weekly",  priority: 0.9 },
    { route: "/products",    changeFrequency: "weekly",  priority: 0.9 },
    { route: "/case-studies",changeFrequency: "weekly",  priority: 0.8 },
    { route: "/blog",        changeFrequency: "daily",   priority: 0.8 },
    { route: "/privacy",     changeFrequency: "monthly", priority: 0.3 },
    { route: "/terms",       changeFrequency: "monthly", priority: 0.3 },
    { route: "/cookies",     changeFrequency: "monthly", priority: 0.3 },
    { route: "/partner",     changeFrequency: "monthly", priority: 0.6 },
    { route: "/tools",       changeFrequency: "monthly", priority: 0.7 },
    { route: "/resources/e-invoice-checklist", changeFrequency: "monthly", priority: 0.6 },
    { route: "/use-cases", changeFrequency: "monthly", priority: 0.7 },
    { route: "/careers", changeFrequency: "monthly", priority: 0.4 },
    { route: "/about",       changeFrequency: "monthly", priority: 0.7 },
    { route: "/contact",     changeFrequency: "monthly", priority: 0.7 },
    { route: "/privacy",     changeFrequency: "monthly", priority: 0.3 },
    { route: "/terms",       changeFrequency: "monthly", priority: 0.3 },
  ];

  const staticEntries = staticRoutes.map(({ route, changeFrequency, priority }) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));

  const blogEntries = getAllPostsMeta().map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const caseStudyEntries = caseStudies.map((c) => ({
    url: `${base}/case-studies/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const productEntries = products.map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const typeEntries = Object.entries(BUSINESS_TYPES).flatMap(([slug, ts]) =>
    ts.map((t) => ({ url: `${base}/products/${slug}/${t.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 })),
  );

  const toolEntries = TOOLS.map((t) => ({ url: `${base}/tools/${t.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 }));

  const serviceEntries = services.map((s) => ({ url: `${base}/services/${s.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 }));

  return [...staticEntries, ...serviceEntries, ...toolEntries, ...productEntries, ...typeEntries, ...blogEntries, ...caseStudyEntries];
}
