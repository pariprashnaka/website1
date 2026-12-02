import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { v2Href } from "@/components/v2/v2-nav-data";
import { TOOLS } from "@/components/v2/v2-tools";

export const metadata: Metadata = {
  title: "Free Business Calculators — SystemFriendly Labs",
  description: "Free GST, reorder point and PF & ESI calculators for Indian businesses.",
  alternates: { canonical: "/tools" },
};

export default function V2Tools() {
  return (
    <main>
      <section className="v2-page-hero v2-cx-hero">
        <p className="v2-chapter-kicker">Free tools</p>
        <h1 className="v2-page-h1">Small calculators,<br /><em>real daily use.</em></h1>
        <p className="v2-page-sub">The sums we see people doing on paper every day. Free, no sign-up.</p>
      </section>
      <section className="v2-uc-list">
        {TOOLS.map((t) => (
          <article key={t.slug} className="v2-uc-row">
            <h2 className="v2-uc-problem">{t.name}</h2>
            <div className="v2-uc-body">
              <p>{t.desc}</p>
              <div className="v2-uc-links"><Link href={v2Href(`/tools/${t.slug}`)}>Open calculator →</Link></div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
