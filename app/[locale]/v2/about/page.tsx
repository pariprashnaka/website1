import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { foundingNote, values, whyUs, products, services, process } from "@/lib/content";
import { v2Href } from "@/components/v2/v2-nav-data";
import V2LazyVideo from "@/components/v2/V2LazyVideo";
import V2Reveal from "@/components/v2/V2Reveal";
import V2Manifest from "@/components/v2/V2Manifest";
import V2Strike from "@/components/v2/V2Strike";
import V2Beliefs from "@/components/v2/V2Beliefs";

export const metadata: Metadata = {
  title: "About — SystemFriendly Labs",
  description: "SystemFriendly Labs builds software for real operations, from Buxar, Bihar. Why we exist, what we believe, and how we work with you.",
  alternates: { canonical: "/about" },
};

const MANIFEST =
  "We sit with the people who will use the software, on the shop floor, at the lab bench, on the ward round, and build it for a Tuesday afternoon, a power cut, and a staff member who has never used an app. It is finished when it works for them.";

const NO = [
  "Features nobody asked for",
  "Fine print you cannot read",
  "Promises we cannot keep",
  "Screens that need a manual",
  "Surprises on handover day"
];

const FACTS: [string, string][] = [
  [String(products.length), "products on one platform"],
  [String(services.length), "service layers to build on"],
  ["Weekly", "working demos, together with you"],
  ["5", "steps from first conversation to launch"],
];

export default function V2About() {
  return (
    <main>
      <V2Reveal />
      <section className="v2-contact-hero">
        <V2LazyVideo className="v2-chapter-video v2-svc-vid v2-pl-vid" src="/videos/about-hero.mp4" />
        <div className="v2-chapter-scrim" />
        <div className="v2-contact-inner">
          <p className="v2-chapter-kicker">About</p>
          <h1 className="v2-page-h1">Built for everyone<br /><em>who builds a business.</em></h1>
          <p className="v2-page-sub">Whatever your trade, whatever your scale, we build dependable software around the way you work. From Buxar, with care.</p>
        </div>
      </section>

      <section className="v2-ab-sec">
        <V2Manifest text={MANIFEST} />
      </section>

      <section className="v2-ab-sec v2-ab-where">
        <div className="v2-ab-pin" aria-hidden="true"><i /><i /><i /></div>
        <div>
          <p className="v2-chapter-kicker">Where we build from</p>
          <h2 className="v2-chapter-h2 v2-left">Buxar, Bihar.<br /><em>Not Silicon Valley.</em></h2>
          <p className="v2-ab-p">{foundingNote}</p>
          <p className="v2-ab-p">We live among the shops, labs, clinics and factories we build for. That is why the software is fast on a weak connection, speaks plain language and respects how a real day runs.</p>
        </div>
      </section>

      <section className="v2-ab-sec">
        <p className="v2-chapter-kicker">What we leave out</p>
        <V2Strike items={NO} />
      </section>

      <section className="v2-ab-sec">
        <p className="v2-chapter-kicker">What we believe</p>
        <V2Beliefs items={[...values.map((v) => ({ k: v.title, d: v.desc })), ...whyUs.map((v) => ({ k: v.title, d: v.desc }))]} />
      </section>

      <section className="v2-ab-sec">
        <p className="v2-chapter-kicker">By the numbers</p>
        <ul className="v2-ab-facts">
          {FACTS.map(([n, t]) => (<li key={t}><b>{n}</b><span>{t}</span></li>))}
        </ul>
      </section>

      <section className="v2-ab-sec">
        <p className="v2-chapter-kicker">How we work</p>
        <ol className="v2-ab-flow">
          {process.map((p) => (<li key={p.idx}><i>{p.idx}</i><h3>{p.title}</h3><p>{p.desc}</p></li>))}
        </ol>
      </section>

      <section className="v2-chapter v2-cta-chapter">
        <p className="v2-chapter-kicker">Early, on purpose</p>
        <h2 className="v2-chapter-h2">Be one of the first.<br /><em>Shape what we build.</em></h2>
        <Link href={v2Href("/contact")} className="v2-cta-link v2-cta-static">
          Talk to us
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </Link>
      </section>
    </main>
  );
}
