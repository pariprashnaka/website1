"use client";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { v2Href } from "./v2-nav-data";

const KEY = "sfl-checklist-einv";
const ITEMS = [
  ["Know your turnover band", "Check your annual aggregate turnover (AATO) every year. At ₹10 crore or more, the 30-day IRP reporting limit applies from 1 April 2025."],
  ["Report on the day you invoice", "Generate the IRN from your billing software when the invoice is raised, not in a weekly or monthly batch."],
  ["Run a daily “no IRN” list", "List every invoice, credit note and debit note that has no IRN, sorted by age."],
  ["Escalate at 20 days", "Anything unreported after 20 days gets a named owner and a same-day fix."],
  ["Cover credit and debit notes", "They fall under the same 30-day limit, so a late credit note can be blocked just like an invoice."],
  ["Stop back-dating", "Dating an invoice earlier than the day you report it uses up part of your 30 days."],
  ["Keep billing and stock in one place", "When invoicing and inventory share one system, the IRN is created as the invoice is raised and the unreported list is always current."],
  ["Review monthly", "Count invoices reported late or rejected each month. The target is zero."],
] as const;

export default function V2ChecklistGate() {
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ name: "", email: "", website: "" });
  const [st, setSt] = useState<"idle" | "sending" | "fail">("idle");
  const [err, setErr] = useState("");
  useEffect(() => {
    const t = setTimeout(() => { try { if (localStorage.getItem(KEY)) setOpen(true); } catch { /* ignore */ } }, 0);
    return () => clearTimeout(t);
  }, []);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  async function go(e: React.FormEvent) {
    e.preventDefault();
    if (!f.name.trim()) return setErr("Please tell us your name.");
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr("Please enter a valid email address.");
    setErr(""); setSt("sending");
    try {
      const r = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: f.name, email: f.email, website: f.website, service: "E-invoice checklist", source: "v2-checklist-einvoice", message: "Downloaded the GST e-invoice 30-day readiness checklist." }),
      });
      if (!r.ok) throw new Error();
      try { localStorage.setItem(KEY, "1"); } catch { /* ignore */ }
      setOpen(true);
    } catch { setSt("fail"); }
  }

  if (!open) {
    return (
      <form className="v2-cl-gate" onSubmit={go} noValidate>
        <h2>Get the free checklist</h2>
        <p>Enter your details to open it. We only use them to reply to you.</p>
        <input placeholder="Your name" value={f.name} onChange={set("name")} autoComplete="name" aria-label="Your name" />
        <input type="email" placeholder="Work email" value={f.email} onChange={set("email")} autoComplete="email" aria-label="Work email" />
        <input className="v2-lp-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set("website")} />
        <button type="submit" disabled={st === "sending"}>{st === "sending" ? "Opening…" : "Open the checklist"}</button>
        {(err || st === "fail") && <p className="v2-lp-err" role="alert">{err || "Something went wrong. Please try again."}</p>}
      </form>
    );
  }
  return (
    <div className="v2-cl-list">
      <ol>{ITEMS.map(([t, d]) => (<li key={t}><label><input type="checkbox" /><span><b>{t}</b><em>{d}</em></span></label></li>))}</ol>
      <p className="v2-cl-note">Rule source: GSTN advisory dated 5 November 2024. Check the latest notifications before acting, and confirm specifics with your tax adviser. Not tax advice.</p>
      <Link className="v2-cl-cta" href={v2Href("/contact")}>Want this automated in your billing? Talk to us →</Link>
    </div>
  );
}
