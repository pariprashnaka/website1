import V2QuickLead from "@/components/v2/V2QuickLead";
import V2BrochureCta from "@/components/v2/V2BrochureCta";
import { BROCHURES } from "@/components/v2/v2-brochures";
import { PRODUCT_CODE } from "@/components/v2/v2-product-codes";
import V2Official from "@/components/v2/V2Official";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { products } from "@/lib/content";
import { v2Href } from "@/components/v2/v2-nav-data";
import { productVideo } from "@/components/v2/v2-product-media";
import V2LazyVideo from "@/components/v2/V2LazyVideo";
import V2ProductReel from "@/components/v2/V2ProductReel";
import V2PriceStrip from "@/components/v2/V2PriceStrip";
import V2Pricing from "@/components/v2/V2Pricing";
import { PRODUCT_SCREENS, shotBase } from "@/components/v2/v2-product-screens";
import { PRICING } from "@/components/v2/v2-pricing";
import { BUSINESS_TYPES } from "@/components/v2/v2-business-types";
import { USE_CASES } from "@/components/v2/v2-use-cases";
import fs from "node:fs";
import path from "node:path";

const WHO: Record<string, string> = { shop: "Shops & traders", lab: "Labs & clinics", cafe: "Cafés & restaurants", employer: "Employers & HR teams", farm: "Farms & estates" };
const STEPS = [
  { t: "See it on your data", d: "A 30-minute demo using your own products, tests, menu or staff list, not a canned slideshow." },
  { t: "Set up & import", d: "We configure the system around how you already work and bring in your existing records." },
  { t: "Train your team", d: "Your people learn on real day-to-day tasks until they are comfortable." },
  { t: "Go live & stay supported", d: "Launch with us beside you, and keep support after launch." },
];

function shotSrc(slug: string, title: string): string | null {
  const base = shotBase(slug, title);
  for (const ext of ["png", "webp", "jpg"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", "screenshots", slug, `${base}.${ext}`))) return `/screenshots/${slug}/${base}.${ext}`;
  }
  return null;
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name} — ${p.tag}`,
    description: p.pitch,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: {
      title: `${p.name} | SystemFriendly Labs`,
      description: p.pitch,
      url: `https://www.systemfriendly.com/products/${p.slug}`,
      siteName: "SystemFriendly Labs",
      type: "website",
    },
  };
}

export default async function V2ProductDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const video = productVideo(p.slug);
  const screens = (PRODUCT_SCREENS[p.slug] ?? []).map((x) => ({ ...x, src: shotSrc(p.slug, x.title) }));
  const cases = USE_CASES.filter((u) => u.productSlug === p.slug).slice(0, 6);
  const audiences = Array.from(new Set(USE_CASES.filter((u) => u.productSlug === p.slug).map((u) => WHO[u.who]).filter(Boolean)));
  let bi = 0;
  const band = () => (bi++ % 2 === 0 ? "v2-band light" : "v2-band dark");
  const others = products.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <main>
      {PRICING[p.slug]?.confirmed && PRICING[p.slug].plans[0].price !== null && (
        <V2PriceStrip name={p.name} price={PRICING[p.slug].plans[0].price as number} unit={PRICING[p.slug].plans[0].unit ?? "month"} href={v2Href("/contact")} />
      )}
      <section className={`v2-page-hero v2-product-hero${video ? " v2-chapter--video" : ""}`}>
        {video && (
          <>
            <V2LazyVideo className="v2-chapter-video" src={video} />
            <div className="v2-chapter-scrim" />
          </>
        )}
        <p className="v2-chapter-kicker">{p.tag}</p>
        {PRODUCT_CODE[p.slug] && PRODUCT_CODE[p.slug] !== p.name && <p className="v2-code">{PRODUCT_CODE[p.slug]}</p>}
        <h1 className="v2-page-h1">{p.name}</h1>
        <p className="v2-page-sub">{p.pitch}</p>
        <Link href={v2Href("/contact")} className="v2-cta-link v2-cta-static">
          Book a demo
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </section>

      <div className={band()}>
      <section className="v2-prose-wrap">
        <div className="v2-prose">
          <p className="v2-chapter-kicker">Overview</p>
          <p className="v2-prose-lead">{p.overview}</p>
          {audiences.length > 0 && (
            <ul className="v2-who">
              <li className="v2-who-k">Built for</li>
              {audiences.map((a) => <li key={a}>{a}</li>)}
            </ul>
          )}
        </div>
      </section>

      {BUSINESS_TYPES[p.slug] && (
        <section className="v2-more" style={{ paddingTop: 0 }}>
          <p className="v2-chapter-kicker">Built for your kind of business</p>
          <h2 className="v2-chapter-h2 v2-left v2-more-h">Pick yours, see how it works for you.</h2>
          <div className="v2-more-grid">
            {BUSINESS_TYPES[p.slug].map((b) => (
              <Link key={b.slug} href={v2Href(`/products/${p.slug}/${b.slug}`)} className="v2-more-card v2-more-act"><span>{b.short}</span><strong>{b.label}</strong><em>See how it works <i>→</i></em></Link>
            ))}
          </div>
        </section>
      )}
      </div>

      {screens.some((x) => x.src) && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: p.name,
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              screenshot: screens.filter((x) => x.src).map((x) => ({
                "@type": "ImageObject",
                name: `${p.name} ${x.title} screen`,
                caption: `${p.name}: ${x.title}`,
                description: x.caption,
                contentUrl: `https://www.systemfriendly.com${x.src}`,
                encodingFormat: "image/png",
              })),
            }),
          }}
        />
      )}

      {screens.length > 0 && (
        <div className={band()}>
        <section className="v2-shots" aria-label={`${p.name} screens`}>
          <p className="v2-chapter-kicker">Inside the product</p>
          <h2 className="v2-chapter-h2 v2-left">See what you&rsquo;re getting.</h2>
          {screens.some((x) => x.src) ? (
            <V2ProductReel name={p.name} slides={screens} />
          ) : (
          <div className="v2-shot-tabs">
            {screens.map((x, i) => (
              <input key={`r${x.n}`} type="radio" name="shot" id={`shot${x.n}`} defaultChecked={i === 0} className="v2-shot-radio" />
            ))}
            <div className="v2-shot-labels">
              {screens.map((x) => (<label key={x.n} htmlFor={`shot${x.n}`}>{x.title}</label>))}
            </div>
            <div className="v2-shot-panels">
              {screens.map((x) => (
                <figure key={x.n} className={`v2-shot-panel v2-shot-p${x.n}`}>
                  <div className="v2-shot-frame">
                    <div className="v2-shot-bar"><i /><i /><i /><span>{p.name}</span></div>
                    {x.src ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={x.src} alt={`${p.name} ${x.title} screen: ${x.caption}`} title={`${p.name} — ${x.title}`} loading="lazy" />
                    ) : (
                      <div className="v2-shot-ph" aria-hidden="true"><b /><b /><b /><b /><b /><b /></div>
                    )}
                  </div>
                  <figcaption><strong>{x.title}.</strong> {x.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          )}
        </section>
        </div>
      )}

      <div className={band()}>
      <section className="v2-split">
        <div>
          <p className="v2-chapter-kicker">The problem</p>
          <p className="v2-prose-body">{p.problem}</p>
        </div>
        <div>
          <p className="v2-chapter-kicker">How it works</p>
          <p className="v2-prose-body">{p.solution}</p>
        </div>
      </section>
      </div>

      <div className={band()}>
      <section className="v2-feature-wrap">
        <p className="v2-chapter-kicker">What&rsquo;s inside</p>
        <h2 className="v2-chapter-h2 v2-left">Everything in one system.</h2>
        <ul className="v2-feature-grid">
          {p.features.map((f, i) => (
            <li key={f}><span className="v2-feat-n">{String(i + 1).padStart(2, "0")}</span>{f}</li>
          ))}
        </ul>
      </section>
      </div>

      {PRICING[p.slug]?.confirmed && (<div className={band()}><V2Pricing slug={p.slug} /></div>)}

      {cases.length > 0 && (
        <div className={band()}>
        <section className="v2-solves">
          <p className="v2-chapter-kicker">Problems it solves</p>
          <h2 className="v2-chapter-h2 v2-left">Real headaches, fixed.</h2>
          <div className="v2-solves-grid">
            {cases.map((u) => (
              <article key={u.short} className="v2-solve">
                <h3>{u.short}</h3>
                <p className="v2-solve-p">{u.problem}</p>
                <p className="v2-solve-c">{u.change}</p>
              </article>
            ))}
          </div>
          <Link href={v2Href("/use-cases")} className="v2-cta-link v2-cta-static">
            Browse the full problem library
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </Link>
        </section>
        </div>
      )}

      <div className={band()}>
      <section className="v2-steps">
        <p className="v2-chapter-kicker">Getting started</p>
        <h2 className="v2-chapter-h2 v2-left">From first call to daily use.</h2>
        <ol className="v2-steps-list">
          {STEPS.map((x, i) => (
            <li key={x.t}><span>{i + 1}</span><h3>{x.t}</h3><p>{x.d}</p></li>
          ))}
        </ol>
      </section>
      </div>

      <div className={band()}>
      <section className="v2-prose-wrap">
        <div className="v2-prose">
          <p className="v2-chapter-kicker">In production</p>
          <p className="v2-prose-lead">{p.results}</p>
          {p.caseStudySlug && (
            <Link href={v2Href(`/case-studies/${p.caseStudySlug}`)} className="v2-cta-link v2-cta-static">
              Read the case study
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          )}
        </div>
      </section>
      </div>

      <div className={band()}>
      <section className="v2-more">
        <p className="v2-chapter-kicker">More products</p>
        <div className="v2-more-grid">
          {others.map((o) => (
            <Link key={o.slug} href={v2Href(`/products/${o.slug}`)} className="v2-more-card">
              <span>{o.tag}</span>
              <strong>{o.name}</strong>
            </Link>
          ))}
        </div>
      </section>
      </div>

      {BROCHURES[p.slug] && <V2BrochureCta slug={p.slug} name={p.name} />}

      <section className="v2-chapter v2-cta-chapter v2-cta-orange">
        <p className="v2-chapter-kicker">Next step</p>
        <h2 className="v2-chapter-h2">
          See {p.name}<br /><em>on your own data.</em>
        </h2>
        <V2QuickLead topic={p.name} source={`v2-product-${p.slug}`} />
      </section>
      <V2Official />
    </main>
  );
}
