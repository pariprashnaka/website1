"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "@/i18n/navigation";

const DELAY = 30_000; // ms on site before it shows
const KEY = "sfl-leadpop";
const QUIET_DAYS = 14;

const seen = () => {
  try {
    const t = Number(localStorage.getItem(KEY) || 0);
    return t && Date.now() - t < QUIET_DAYS * 864e5;
  } catch { return false; }
};
const mark = () => { try { localStorage.setItem(KEY, String(Date.now())); } catch { /* ignore */ } };

export default function V2LeadPop() {
  const path = usePathname();
  const blocked = /\/(contact|privacy|terms|cookies)/.test(path || "");
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done" | "fail">("idle");
  const [f, setF] = useState({ name: "", email: "", phone: "", message: "", website: "" });
  const [err, setErr] = useState("");
  const first = useRef<HTMLInputElement>(null);
  const prev = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (blocked) return;
    const force = new URLSearchParams(window.location.search).get("lead") === "1";
    if (!force && seen()) return;
    let t0 = Date.now();
    try {
      const v = Number(sessionStorage.getItem("sfl-t0") || 0);
      if (v) t0 = v; else sessionStorage.setItem("sfl-t0", String(t0));
    } catch { /* ignore */ }
    const fire = () => {
      prev.current = document.activeElement as HTMLElement;
      setOpen(true);
    };
    if (force) { fire(); return; }
    const iv = setInterval(() => {
      if (Date.now() - t0 >= DELAY && document.visibilityState === "visible") {
        clearInterval(iv);
        if (!seen()) fire();
      }
    }, 1000);
    return () => clearInterval(iv);
  }, [blocked]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => first.current?.focus(), 350);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", key);
    const o = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { clearTimeout(t); document.removeEventListener("keydown", key); document.body.style.overflow = o; };
  }, [open]);

  function close() {
    mark();
    setOpen(false);
    prev.current?.focus?.();
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.name.trim()) return setErr("Please tell us your name.");
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr("Please enter a valid email address.");
    if (!f.message.trim()) return setErr("Tell us a little about what you need.");
    setErr(""); setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: f.name, email: f.email, website: f.website, service: "Not specified", source: "v2-popup", message: f.message + (f.phone ? `\n\nPhone: ${f.phone}` : "") }),
      });
      if (!res.ok) throw new Error();
      mark(); setState("done");
      setTimeout(() => setOpen(false), 4200);
    } catch { setState("fail"); }
  }

  if (!open) return null;
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  return (
    <div className="v2-lp" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="v2-lp-card" role="dialog" aria-modal="true" aria-labelledby="v2-lp-t">
        <button type="button" className="v2-lp-x" aria-label="Close" onClick={close}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" /></svg>
        </button>
        <div className="v2-lp-glow" aria-hidden="true" />

        {state === "done" ? (
          <div className="v2-lp-done">
            <div className="v2-lp-brand" aria-label="SystemFriendly Labs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/mark.png" alt="" width={44} height={26} />
              <b>SystemFriendly <span>Labs</span></b>
            </div>
            <svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="M15 27l8 8 14-16" /></svg>
            <h3>Thank you{f.name ? `, ${f.name.trim().split(" ")[0]}` : ""}.</h3>
            <p>We&rsquo;ll reply within two business days with real next steps.</p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="v2-lp-brand" aria-label="SystemFriendly Labs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/mark.png" alt="" width={44} height={26} />
              <b>SystemFriendly <span>Labs</span></b>
            </div>
            <p className="v2-lp-kick">Let&rsquo;s talk</p>
            <h3 id="v2-lp-t">Tell us what you&rsquo;re <em>building.</em></h3>
            <p className="v2-lp-sub">A few details and a real person from our team will reply within two business days.</p>

            <div className="v2-lp-row">
              <label>
                <span>Your name</span>
                <input ref={first} value={f.name} onChange={set("name")} autoComplete="name" placeholder="Full name" />
              </label>
              <label>
                <span>Work email</span>
                <input type="email" value={f.email} onChange={set("email")} autoComplete="email" placeholder="you@company.com" />
              </label>
            </div>
            <label>
              <span>Phone <i>(optional)</i></span>
              <input type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" placeholder="+91" />
            </label>
            <label>
              <span>What do you need?</span>
              <textarea rows={3} value={f.message} onChange={set("message")} placeholder="A system for billing, an AI assistant, a mobile app…" />
            </label>
            <input className="v2-lp-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set("website")} />

            {err && <p className="v2-lp-err" role="alert">{err}</p>}
            {state === "fail" && <p className="v2-lp-err" role="alert">Something went wrong. Please try again.</p>}

            <button type="submit" className="v2-lp-go" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : "Send it to us"} <span aria-hidden="true">→</span>
            </button>
            <p className="v2-lp-fine">We only use this to reply to you. <button type="button" onClick={close}>Maybe later</button></p>
          </form>
        )}
      </div>
    </div>
  );
}
