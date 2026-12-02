import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { v2Href } from "@/components/v2/v2-nav-data";

export const metadata: Metadata = {
  title: "Partner with SystemFriendly Labs — Referral Programme",
  description: "Accountants, consultants and local IT shops: introduce a business to SystemFriendly Labs and earn a commission on every customer who goes live.",
  alternates: { canonical: "/partner" },
};

const WHO = [
  ["Accountants & CAs", "Your clients already ask what to use for billing and stock."],
  ["Consultants", "Add a working system to your advice, without building one."],
  ["Local IT shops & resellers", "Bring a product line your customers can start using in days."],
];
const STEPS = [
  ["Introduce", "Share a business that needs a system. A call or a WhatsApp message is enough."],
  ["We sit with them", "We run the demo, set it up together and train their team."],
  ["You earn", "A commission on every customer who goes live, paid on a fixed schedule."],
];

export default function V2Partner() {
  return (
    <main>
      <section className="v2-page-hero v2-cx-hero">
        <p className="v2-chapter-kicker">Partners</p>
        <h1 className="v2-page-h1">Know a business that<br /><em>needs a system?</em></h1>
        <p className="v2-page-sub">Introduce them to us. We build it together with them, and you earn on every customer who goes live.</p>
      </section>
      <div className="v2-band light"><section className="v2-uc-list">
        {WHO.map(([h, t]) => (<article key={h} className="v2-uc-row"><h2 className="v2-uc-problem">{h}</h2><div className="v2-uc-body"><p>{t}</p></div></article>))}
      </section></div>
      <div className="v2-band dark"><section className="v2-uc-list">
        {STEPS.map(([h, t], i) => (<article key={h} className="v2-uc-row"><h2 className="v2-uc-problem">{i + 1}. {h}</h2><div className="v2-uc-body"><p>{t}</p></div></article>))}
      </section></div>
      <div className="v2-band light"><section className="v2-cx-faq">
        <h2>Become a partner</h2>
        <p>Tell us who you are and who you work with. We will share the commission terms on a call.</p>
        <p className="v2-cx-more"><Link href={v2Href("/contact")}>Talk to us →</Link></p>
      </section></div>
    </main>
  );
}
