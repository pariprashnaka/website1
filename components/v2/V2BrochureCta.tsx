"use client";
import { useEffect, useRef, useState } from "react";
import { BROCHURES } from "./v2-brochures";

export default function V2BrochureCta({ slug, name }: { slug: string; name: string }) {
  const b = BROCHURES[slug];
  const KEY = `sfl-brochure-${slug}`;
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [st, setSt] = useState<"idle" | "sending" | "fail">("idle");
  const [err, setErr] = useState("");
  const [f, setF] = useState({ name: "", email: "", phone: "", org: "", website: "" });
  const first = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const download = () => {
    const a = document.createElement("a");
    a.href = b.file; a.download = b.file.split("/").pop() || "brochure.pdf"; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
  };

  const close = () => { setOpen(false); setTimeout(() => setDone(false), 300); opener.current?.focus?.(); };

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => first.current?.focus(), 300);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", key);
    const o = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { clearTimeout(t); document.removeEventListener("keydown", key); document.body.style.overflow = o; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!b) return null;
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  function start(e: React.MouseEvent<HTMLElement>) {
    opener.current = e.currentTarget;
    let known = false;
    try { known = !!localStorage.getItem(KEY); } catch { /* ignore */ }
    if (known) { download(); return; }
    setOpen(true);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.name.trim()) return setErr("Please tell us your name.");
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr("Please enter a valid email address.");
    setErr(""); setSt("sending");
    download(); // instant: the download starts as soon as the form is valid
    try {
      const r = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.name, email: f.email, company: f.org, website: f.website, service: name, source: `v2-brochure-${slug}`,
          message: `Downloaded the ${name} brochure.${f.phone ? `\nPhone: ${f.phone}` : ""}`,
        }),
      });
      if (!r.ok) throw new Error();
      try { localStorage.setItem(KEY, "1"); } catch { /* ignore */ }
    } catch { /* the file has already downloaded; the lead is best-effort */ }
    setSt("idle"); setDone(true);
  }

  return (
    <section className="v2-br" aria-labelledby={`br-${slug}`}>
      <div className="v2-br-in">
        <button type="button" className="v2-br-cover" onClick={start} aria-label={`Download the ${name} brochure`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={b.cover} alt={`${name} brochure cover`} width={520} height={736} loading="lazy" />
          <span className="v2-br-badge">PDF · {b.pages} pages</span>
        </button>
        <div className="v2-br-copy">
          <p className="v2-chapter-kicker">Brochure</p>
          <h2 id={`br-${slug}`}>Take {name} <em>with you.</em></h2>
          <p className="v2-br-sub">A short guide you can read on your phone, print, or pass to your team.</p>
          <ul>{b.inside.map((i) => <li key={i}>{i}</li>)}</ul>
          <button type="button" className="v2-br-go" onClick={start}>
            Download now
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 4v11m0 0l-4.500-4.500M12 15l4.500-4.500M5 19h14" /></svg>
          </button>
          <p className="v2-br-fine">Free · PDF · opens instantly</p>
        </div>
      </div>

      {open && (
        <div className="v2-lp" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
          <div className="v2-lp-card" role="dialog" aria-modal="true" aria-labelledby={`brd-${slug}`}>
            <button type="button" className="v2-lp-x" aria-label="Close" onClick={close}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" /></svg>
            </button>
            <div className="v2-lp-glow" aria-hidden="true" />
            {done ? (
              <div className="v2-lp-done">
                <svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="M15 27l8 8 14-16" /></svg>
                <h3>Your download has started.</h3>
                <p>If nothing happened, <a className="v2-br-link" href={b.file} download>tap here to download it</a>.</p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="v2-lp-brand">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/brand/mark.png" alt="" width={44} height={26} />
                  <b>SystemFriendly <span>Labs</span></b>
                </div>
                <p className="v2-lp-kick">Free brochure</p>
                <h3 id={`brd-${slug}`}>Get the {name} <em>brochure.</em></h3>
                <p className="v2-lp-sub">Tell us who you are and your download starts right away.</p>
                <div className="v2-lp-row">
                  <label><span>Your name</span><input ref={first} value={f.name} onChange={set("name")} autoComplete="name" placeholder="Full name" /></label>
                  <label><span>Work email</span><input type="email" value={f.email} onChange={set("email")} autoComplete="email" placeholder="you@lab.com" /></label>
                </div>
                <div className="v2-lp-row">
                  <label><span>Phone <i>(optional)</i></span><input type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" placeholder="+91" /></label>
                  <label><span>Lab name <i>(optional)</i></span><input value={f.org} onChange={set("org")} autoComplete="organization" placeholder="Your lab" /></label>
                </div>
                <input className="v2-lp-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set("website")} />
                {err && <p className="v2-lp-err" role="alert">{err}</p>}
                <button type="submit" className="v2-lp-go" disabled={st === "sending"}>Download now <span aria-hidden="true">↓</span></button>
                <p className="v2-lp-fine">We only use this to reply to you.</p>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
