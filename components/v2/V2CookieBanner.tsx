"use client";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { v2Href } from "./v2-nav-data";
import { CONSENT_OPEN_EVENT, gpcOn, readConsent, writeConsent } from "@/lib/consent";

export default function V2CookieBanner() {
  const [show, setShow] = useState(false);
  const [cur, setCur] = useState<boolean | null>(null);

  useEffect(() => {
    const c = readConsent();
    setCur(c ? c.analytics : null);
    if (!c) setShow(true);
    const open = () => { const x = readConsent(); setCur(x ? x.analytics : null); setShow(true); };
    window.addEventListener(CONSENT_OPEN_EVENT, open);
    const click = (e: MouseEvent) => { if ((e.target as HTMLElement)?.closest?.("[data-cookie-settings]")) open(); };
    document.addEventListener("click", click);
    return () => { window.removeEventListener(CONSENT_OPEN_EVENT, open); document.removeEventListener("click", click); };
  }, []);

  if (!show) return null;
  const choose = (a: boolean) => { writeConsent(a); setCur(a && !gpcOn()); setShow(false); };

  return (
    <div className="v2-ck" role="dialog" aria-modal="false" aria-labelledby="v2-ck-t">
      <h2 id="v2-ck-t">Your cookie choice</h2>
      <p>
        We use essential storage to run this site. With your consent we also use Google Analytics cookies to count visits, in aggregate.
        Nothing else is tracked, and analytics stays off unless you accept.{" "}
        <Link href={v2Href("/cookies")}>Cookie Policy</Link> · <Link href={v2Href("/privacy")}>Privacy Policy</Link>
      </p>
      {gpcOn() && <p className="v2-ck-note">Your browser sends a Global Privacy Control signal, so analytics will stay off.</p>}
      {cur !== null && <p className="v2-ck-note">Current choice: analytics {cur ? "on" : "off"}.</p>}
      <div className="v2-ck-row">
        <button type="button" className="v2-ck-b" onClick={() => choose(false)}>Reject</button>
        <button type="button" className="v2-ck-b" onClick={() => choose(true)}>Accept analytics</button>
      </div>
    </div>
  );
}
