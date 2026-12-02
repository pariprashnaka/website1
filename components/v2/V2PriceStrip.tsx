"use client";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";

export default function V2PriceStrip({ name, price, unit, href }: { name: string; price: number; unit: string; href: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => setOn(window.scrollY > 600);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <div className={`v2-strip${on ? " on" : ""}`} aria-hidden={!on}>
      <span>{name} from <b>₹{price.toLocaleString("en-IN")}</b> / {unit}</span>
      <Link href={href} tabIndex={on ? 0 : -1}>Book a free demo</Link>
    </div>
  );
}
