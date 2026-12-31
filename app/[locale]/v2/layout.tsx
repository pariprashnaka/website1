/**
 * V2 layout — bypasses the existing Nav + Footer (those live in the
 * (main) route group now). Loads Instrument Serif (display) + Inter
 * (body) for the Apple-style redesign.
 */
import V2PWA from "@/components/v2/V2PWA";
import { Instrument_Serif } from "next/font/google";
import V2Nav from "@/components/v2/V2Nav";
import V2Footer from "@/components/v2/V2Footer";
import V2Concierge from "@/components/v2/V2Concierge";
import V2CookieBanner from "@/components/v2/V2CookieBanner";
import V2LeadPop from "@/components/v2/V2LeadPop";
import "../../globals.css";
import "./v2.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const ORG_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization", "@id": "https://www.systemfriendly.com/#org", name: "SystemFriendly Labs",
      url: "https://www.systemfriendly.com", logo: "https://www.systemfriendly.com/brand/mark.png", email: "info@systemfriendly.com",
      description: "Cloud software for labs, hospitals, retail and trading, cafes, HR and agriculture, plus custom software, AI and automation.",
      contactPoint: [{ "@type": "ContactPoint", contactType: "sales", telephone: "+91-9508876846", email: "info@systemfriendly.com", availableLanguage: ["English", "Hindi"] }],
    },
    { "@type": "WebSite", "@id": "https://www.systemfriendly.com/#site", url: "https://www.systemfriendly.com", name: "SystemFriendly Labs", publisher: { "@id": "https://www.systemfriendly.com/#org" }, inLanguage: "en" },
  ],
});

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${instrumentSerif.variable} v2-root`} data-theme="light" suppressHydrationWarning>
      <script
        dangerouslySetInnerHTML={{
          __html: `try{var t=localStorage.getItem("sfl-theme");if(t==="dark")document.currentScript.parentElement.setAttribute("data-theme","dark")}catch(e){}`,
        }}
      />
      <V2Nav />
      {children}
      <V2Footer />
      <V2Concierge />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ORG_LD }} />
      <V2LeadPop />
      <V2PWA />
      <V2CookieBanner />
    </div>
  );
}
