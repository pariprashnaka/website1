import { products } from "@/lib/content";
import { getAllPostsMeta } from "@/lib/blog";

export const dynamic = "force-static";
const BASE = "https://www.systemfriendly.com";

export function GET() {
  const lines = [
    "# SystemFriendly Labs",
    "",
    "> SystemFriendly Labs builds cloud software for businesses: lab management (SF-LIMS), hospital and clinic management (SF-HMS), inventory and billing (SF-Inventory), cafe operations, HR and payroll, agriculture and drone services. We also build custom software, AI assistants and automation.",
    "",
    "## Products",
    ...products.map((p) => `- [${p.name}](${BASE}/products/${p.slug}): ${p.pitch.replace(/\s+/g, " ").slice(0, 220)}`),
    "",
    "## Key pages",
    `- [Services](${BASE}/services): custom software, AI and automation work`,
    `- [Case studies](${BASE}/case-studies): real projects and results`,
    `- [Blog](${BASE}/blog): guides on GST, compliance, AI and software for small businesses`,
    `- [Contact](${BASE}/contact): talk to the team, or WhatsApp +91 95088 76846`,
    "",
    "## Guides",
    ...getAllPostsMeta().slice(0, 40).map((p) => `- [${p.title}](${BASE}/blog/${p.slug}): ${String(p.description || "").replace(/\s+/g, " ").slice(0, 160)}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
