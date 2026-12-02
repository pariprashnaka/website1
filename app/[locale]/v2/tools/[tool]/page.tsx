import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { v2Href } from "@/components/v2/v2-nav-data";
import { TOOLS } from "@/components/v2/v2-tools";
import V2Calc from "@/components/v2/V2Calc";

export function generateStaticParams() { return TOOLS.map((t) => ({ tool: t.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ tool: string }> }): Promise<Metadata> {
  const slug = (await params).tool;
  const t = TOOLS.find((x) => x.slug === slug);
  if (!t) return {};
  return { title: t.title, description: t.desc, alternates: { canonical: `/tools/${t.slug}` } };
}

export default async function V2Tool({ params }: { params: Promise<{ tool: string }> }) {
  const slug = (await params).tool;
  const t = TOOLS.find((x) => x.slug === slug);
  if (!t) notFound();
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "FAQPage", mainEntity: t.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      { "@type": "WebApplication", name: t.name, applicationCategory: "BusinessApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "INR" } },
    ],
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="v2-page-hero v2-cx-hero">
        <p className="v2-chapter-kicker">Free tools</p>
        <h1 className="v2-page-h1">{t.h1}</h1>
        <p className="v2-page-sub">{t.desc}</p>
      </section>
      <section className="v2-cx-wrap"><V2Calc slug={t.slug} /></section>
      <section className="v2-cx-faq">
        <h2>Questions</h2>
        {t.faq.map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}
        <p className="v2-cx-more">Want this built into your daily billing and stock? <Link href={v2Href("/contact")}>Book a free demo →</Link></p>
      </section>
    </main>
  );
}
