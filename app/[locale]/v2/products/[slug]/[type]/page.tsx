import V2Official from "@/components/v2/V2Official";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import fs from "node:fs";
import path from "node:path";
import { Link } from "@/i18n/navigation";
import { products } from "@/lib/content";
import { v2Href } from "@/components/v2/v2-nav-data";
import V2ProductReel from "@/components/v2/V2ProductReel";
import { PRODUCT_SCREENS, shotBase } from "@/components/v2/v2-product-screens";
import { BUSINESS_TYPES } from "@/components/v2/v2-business-types";

function shotSrc(slug: string, title: string): string | null {
  const base = shotBase(slug, title);
  for (const ext of ["png", "webp", "jpg"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", "screenshots", slug, `${base}.${ext}`))) return `/screenshots/${slug}/${base}.${ext}`;
  }
  return null;
}

export function generateStaticParams() {
  return Object.entries(BUSINESS_TYPES).flatMap(([slug, ts]) => ts.map((t) => ({ slug, type: t.slug })));
}

type P = { params: Promise<{ slug: string; type: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug, type } = await params;
  const p = products.find((x) => x.slug === slug);
  const t = BUSINESS_TYPES[slug]?.find((x) => x.slug === type);
  if (!p || !t) return {};
  return {
    title: `${p.name} for ${t.label}`,
    description: `${t.h1} ${t.sub}`,
    alternates: { canonical: `/products/${slug}/${type}` },
    openGraph: { title: `${p.name} for ${t.label} | SystemFriendly Labs`, description: t.sub, url: `https://www.systemfriendly.com/products/${slug}/${type}`, siteName: "SystemFriendly Labs", type: "website" },
  };
}

const ACC: Record<string, { a: string; ink: string }> = {
  "retail-shop": { a: "#e8731a", ink: "#1a0c02" },
  "trading-business": { a: "#3fe0c5", ink: "#04201b" },
  "restaurant-cafe": { a: "#f5b94a", ink: "#241600" },
  "pathology-lab": { a: "#e8731a", ink: "#1a0c02" },
  "diagnostic-centre": { a: "#7aa2ff", ink: "#0a1230" },
  "collection-centre": { a: "#3fe0c5", ink: "#04201b" },
  "small-manufacturing": { a: "#7aa2ff", ink: "#0a1230" },
};

const Arrow = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>);

export default async function V2BusinessType({ params }: P) {
  const { slug, type } = await params;
  const p = products.find((x) => x.slug === slug);
  const all = BUSINESS_TYPES[slug];
  const t = all?.find((x) => x.slug === type);
  if (!p || !t) notFound();
  const screens = (PRODUCT_SCREENS[slug] ?? []).map((x) => ({ ...x, src: shotSrc(slug, x.title) }));
  const others = all.filter((x) => x.slug !== type);
  const acc = ACC[type] ?? ACC["retail-shop"];
  return (
    <main className="v2-bt" style={{ "--bt-a": acc.a, "--bt-ink": acc.ink } as React.CSSProperties}>
      <section className="v2-page-hero v2-product-hero v2-bt-hero">
        <p className="v2-chapter-kicker">{p.name} · {t.label}</p>
        <h1 className="v2-page-h1">{t.h1}</h1>
        <p className="v2-page-sub">{t.sub}</p>
        <Link href={v2Href("/contact")} className="v2-cta-link v2-cta-static">Book a demo<Arrow /></Link>
      </section>

      <section className="v2-prose-wrap">
        <div className="v2-prose">
          <p className="v2-chapter-kicker">Who it is for · {t.label}</p>
          <p className="v2-prose-lead">{t.lead}</p>
        </div>
      </section>

      <div className="v2-bt-band light">
      <section className="v2-solves">
        <p className="v2-chapter-kicker">What changes</p>
        <h2 className="v2-chapter-h2 v2-left">A calmer day, start to finish.</h2>
        <div className="v2-solves-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
          {t.changes.map((c) => (
            <article key={c.t} className="v2-solve"><h3>{c.t}</h3><p className="v2-solve-c">{c.d}</p></article>
          ))}
        </div>
      </section>
      </div>

      {screens.some((x) => x.src) && (
        <section className="v2-shots" aria-label={`${p.name} screens`}>
          <p className="v2-chapter-kicker">Inside the product</p>
          <h2 className="v2-chapter-h2 v2-left">See what you&rsquo;re getting.</h2>
          <V2ProductReel name={p.name} slides={screens} />
        </section>
      )}

      <div className="v2-bt-band accent">
      <section className="v2-feature-wrap">
        <p className="v2-chapter-kicker">What you get</p>
        <h2 className="v2-chapter-h2 v2-left">Everything you need, in one system.</h2>
        <ul className="v2-feature-grid">
          {t.features.map((f, i) => (<li key={f}><span className="v2-feat-n">{String(i + 1).padStart(2, "0")}</span>{f}</li>))}
        </ul>
      </section>
      </div>

      <div className="v2-bt-band light">
      <section className="v2-pr">
        <p className="v2-chapter-kicker">Questions</p>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: t.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }} />
        <dl className="v2-pr-faq">{t.faq.map((f) => <div key={f.q}><dt>{f.q}</dt><dd>{f.a}</dd></div>)}</dl>
      </section>
      </div>

      <section className="v2-more">
        <p className="v2-chapter-kicker">Other businesses we build this for</p>
        <div className="v2-more-grid">
          {others.map((o) => (
            <Link key={o.slug} href={v2Href(`/products/${slug}/${o.slug}`)} className="v2-more-card"><span>{o.short}</span><strong>{o.label}</strong></Link>
          ))}
        </div>
        <p style={{ marginTop: 24 }}><Link href={v2Href(`/products/${slug}`)} className="v2-cta-link v2-cta-static">All of {p.name}<Arrow /></Link></p>
      </section>

      <section className="v2-chapter v2-cta-chapter">
        <p className="v2-chapter-kicker">Next step</p>
        <h2 className="v2-chapter-h2">See it<br /><em>{slug === "sf-lims" ? "in your own lab." : "on your own stock."}</em></h2>
        <Link href={v2Href("/contact")} className="v2-cta-link v2-cta-static">Book a 30-minute demo<Arrow /></Link>
      </section>
      <V2Official />
    </main>
  );
}
