"use client";
import { useState } from "react";
import { waLink } from "./V2WhatsApp";

export default function V2QuickLead({ topic, source }: { topic: string; source: string }) {
  const [f, setF] = useState({ name: "", email: "", phone: "", website: "" });
  const [st, setSt] = useState<"idle" | "sending" | "done" | "fail">("idle");
  const [err, setErr] = useState("");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  async function go(e: React.FormEvent) {
    e.preventDefault();
    if (!f.name.trim()) return setErr("Please tell us your name.");
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr("Please enter a valid email address.");
    setErr(""); setSt("sending");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.name, email: f.email, website: f.website, service: topic, source,
          message: `Demo request: ${topic}${f.phone ? `\nPhone: ${f.phone}` : ""}`,
        }),
      });
      if (!r.ok) throw new Error();
      setSt("done");
    } catch { setSt("fail"); }
  }

  if (st === "done") return <p className="v2-ql-done">Thank you, {f.name.trim().split(" ")[0]}. We&rsquo;ll be in touch within two business days.</p>;
  return (
    <form className="v2-ql" onSubmit={go} noValidate>
      <input placeholder="Your name" value={f.name} onChange={set("name")} autoComplete="name" aria-label="Your name" />
      <input type="email" placeholder="Work email" value={f.email} onChange={set("email")} autoComplete="email" aria-label="Work email" />
      <input type="tel" placeholder="Phone (optional)" value={f.phone} onChange={set("phone")} autoComplete="tel" aria-label="Phone" />
      <input className="v2-lp-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set("website")} />
      <button type="submit" disabled={st === "sending"}>{st === "sending" ? "Sending…" : "Request a demo"}</button>
      {(err || st === "fail") && <p className="v2-lp-err" role="alert">{err || "Something went wrong. Please try again."}</p>}
      <a className="v2-ql-wa" href={waLink(`Hi SystemFriendly Labs, I'd like a demo of ${topic}.`)} target="_blank" rel="noopener noreferrer">or message us on WhatsApp →</a>
    </form>
  );
}
