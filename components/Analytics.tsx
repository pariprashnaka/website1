"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { analyticsAllowed, CONSENT_EVENT } from "@/lib/consent";

function clearGaCookies() {
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = ["", host, "." + host, parts.length > 2 ? "." + parts.slice(-2).join(".") : ""];
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (name === "_ga" || name.startsWith("_ga_") || name === "_gid" || name.startsWith("_gat")) {
      domains.forEach((d) => { document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? "; domain=" + d : ""}`; });
    }
  });
}

export default function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const [on, setOn] = useState(false);

  useEffect(() => {
    const sync = () => {
      const ok = analyticsAllowed();
      setOn(ok);
      if (gaId) (window as unknown as Record<string, boolean>)[`ga-disable-${gaId}`] = !ok;
      if (!ok) clearGaCookies();
    };
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, [gaId]);

  if (!gaId || !on) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
