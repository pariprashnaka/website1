import type { Metadata } from "next";
import V2ContactForm from "@/components/v2/V2ContactForm";
import V2LazyVideo from "@/components/v2/V2LazyVideo";
import { v2Href } from "@/components/v2/v2-nav-data";
import V2Reveal from "@/components/v2/V2Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell SystemFriendly Labs about your operation. We reply within two business days with real next steps.",
  alternates: { canonical: "/contact" },
};

const WA = "https://wa.me/919508876846?text=" + encodeURIComponent("Hi SystemFriendly Labs, I'd like to talk about my operation.");

const STEPS = [
  ["01", "You tell us the problem", "A few lines is enough. No forms to fill beyond this one."],
  ["02", "We reply with substance", "Within two business days, from the people who would build it."],
  ["03", "We tell you honestly", "If we can help, you get a plan. If not, we say so."],
];

export default function V2Contact() {
  return (
    <main>
      <V2Reveal />
      <section className="v2-contact-hero">
        <V2LazyVideo className="v2-chapter-video v2-svc-vid v2-ct-vid" src="/videos/contact-hero.mp4" />
        <div className="v2-chapter-scrim" />
        <div className="v2-contact-inner">
          <p className="v2-chapter-kicker">Contact</p>
          <h1 className="v2-page-h1">Tell us what<br /><em>needs fixing.</em></h1>
          <p className="v2-page-sub">Six quick questions. A real reply from the people who would build it.</p>
        </div>
      </section>

      <section className="v2-contact-grid">
        <V2ContactForm />
        <aside className="v2-contact-side">
          <p className="v2-ct-live"><i />We reply within two business days</p>
          <a className="v2-contact-card" href="mailto:info@systemfriendly.com">
            <span>Email</span>
            <b>info@systemfriendly.com</b>
            <small>Best for detailed requirements</small>
          </a>
          <a className="v2-contact-card" href={WA} target="_blank" rel="noopener noreferrer">
            <span>WhatsApp</span>
            <b>+91 95088 76846</b>
            <small>Best for a quick question</small>
          </a>
          <a className="v2-contact-card" href={v2Href("/products")}>
            <span>Prefer to see it first?</span>
            <b>Explore the platform</b>
            <small>Screens, brochures and pricing</small>
          </a>
          <div className="v2-contact-social">
            <a href="https://linkedin.com/in/systemfriendly-labs-1199a9423" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://instagram.com/systemfriendlylabs" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://x.com/SystemFriendly" target="_blank" rel="noopener noreferrer">X</a>
          </div>
        </aside>
      </section>

      <section className="v2-ct-steps">
        <h2>What happens next</h2>
        <ol>
          {STEPS.map(([n, t, d]) => (
            <li key={n}><b>{n}</b><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ol>
      </section>
    </main>
  );
}
