import { Link } from "@/i18n/navigation";
import { v2Href } from "./v2-nav-data";
import { PRICING } from "./v2-pricing";

export default function V2Pricing({ slug }: { slug: string }) {
  const d = PRICING[slug];
  if (!d) return null;
  return (
    <section className="v2-pr" id="pricing" aria-label="Pricing">
      <p className="v2-chapter-kicker">Pricing</p>
      <h2 className="v2-chapter-h2 v2-left">{d.title}</h2>
      <p className="v2-pr-sub">{d.sub}</p>
      <div className="v2-pr-grid">
        {d.plans.map((p) => (
          <article key={p.name} className={`v2-pr-card${p.popular ? " pop" : ""}`}>
            {p.popular && <span className="v2-pr-badge">Most popular</span>}
            <h3>{p.name}</h3>
            <p className="v2-pr-blurb">{p.blurb}</p>
            <p className="v2-pr-price">
              {p.price === null ? <b>Custom</b> : <><b>₹{p.price.toLocaleString("en-IN")}</b><span> / {p.unit ?? "month"}</span></>}
            </p>
            <Link href={v2Href("/contact")} className={`v2-pr-btn${p.popular ? " solid" : ""}`}>{p.cta}</Link>
            <ul>{p.features.map((f) => <li key={f} className={f.startsWith("Everything in") ? "lead" : undefined}>{f}</li>)}</ul>
          </article>
        ))}
      </div>
      <div className="v2-pr-lower">
        <div>
          <p className="v2-chapter-kicker">In every plan</p>
          <ul className="v2-pr-every">{d.every.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
        <div>
          <p className="v2-chapter-kicker">About pricing</p>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: d.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }} />
          <dl className="v2-pr-faq">{d.faq.map((f) => <div key={f.q}><dt>{f.q}</dt><dd>{f.a}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  );
}
