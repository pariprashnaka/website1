/**
 * V2 layout — bypasses the existing Nav + Footer (those live in the
 * (main) route group now). Loads Instrument Serif (display) + Inter
 * (body) for the Apple-style redesign.
 */
import { Instrument_Serif } from "next/font/google";
import V2Nav from "@/components/v2/V2Nav";
import V2Footer from "@/components/v2/V2Footer";
import V2Concierge from "@/components/v2/V2Concierge";
import V2CookieBanner from "@/components/v2/V2CookieBanner";
import V2WhatsApp from "@/components/v2/V2WhatsApp";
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

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${instrumentSerif.variable} v2-root`}>
      <V2Nav />
      {children}
      <V2Footer />
      <V2Concierge />
      <V2WhatsApp />
      <V2LeadPop />
      <V2CookieBanner />
    </div>
  );
}
