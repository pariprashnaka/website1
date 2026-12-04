"use client";
import SutraAvatar from "./SutraAvatar";
import { useCallback, useEffect, useRef, useState } from "react";
import { v2Href } from "./v2-nav-data";

type Seg = { t: string; href?: string };
type Msg = { role: "user" | "bot"; text: string; cta?: boolean };

const CHIPS = ["What do you build?", "Tell me about SF-HMS", "I run a shop. What fits me?", "How do we start?"];
const FALLBACK = "I don't have a good answer to that one. A real person from the team will, though.";

function parse(text: string): Seg[] {
  const out: Seg[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0, m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push({ t: text.slice(last, m.index) });
    const h = m[2];
    out.push({ t: m[1], href: h.startsWith("/") ? v2Href(h) : h });
    last = re.lastIndex;
  }
  if (last < text.length) out.push({ t: text.slice(last) });
  return out;
}

function Rich({ text, count }: { text: string; count: number }) {
  let left = count;
  return (
    <>
      {parse(text).map((s, i) => {
        if (left <= 0) return null;
        const part = s.t.slice(0, left);
        left -= s.t.length;
        return s.href ? <a key={i} href={s.href} {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{part}</a> : <span key={i}>{part}</span>;
      })}
    </>
  );
}
const plainLen = (t: string) => parse(t).reduce((n, s) => n + s.t.length, 0);

export default function V2Concierge() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [reveal, setReveal] = useState(0);
  const [nudge, setNudge] = useState(false);
  const [wave, setWave] = useState(false);
  const [speakOn, setSpeakOn] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  useEffect(() => { setCanSpeak("speechSynthesis" in window); }, []);
  const scroller = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const w1 = setTimeout(() => setWave(true), 3500);
    const w2 = setTimeout(() => setWave(false), 7500);
    const t = setTimeout(() => setNudge(true), 9000);
    const h = setTimeout(() => setNudge(false), 16000);
    return () => { clearTimeout(t); clearTimeout(h); clearTimeout(w1); clearTimeout(w2); };
  }, []);
  useEffect(() => { if (open) { setNudge(false); setTimeout(() => inputRef.current?.focus(), 250); } }, [open]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  useEffect(() => { scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" }); }, [msgs, busy, reveal]);

  const last = msgs[msgs.length - 1];
  const typing = !!last && last.role === "bot" && reveal < plainLen(last.text);
  useEffect(() => {
    if (!typing) return;
    const id = setInterval(() => setReveal((r) => r + 2), 16);
    return () => clearInterval(id);
  }, [typing, msgs.length]);

  const stopSpeech = useCallback(() => { try { window.speechSynthesis?.cancel(); } catch {} setSpeaking(false); }, []);
  useEffect(() => { if (!open) stopSpeech(); }, [open, stopSpeech]);
  useEffect(() => () => stopSpeech(), [stopSpeech]);
  useEffect(() => {
    if (!speakOn || !last || last.role !== "bot" || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const plain = last.text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");
    const u = new SpeechSynthesisUtterance(plain);
    const hi = /[\u0900-\u097F]/.test(plain);
    u.lang = hi ? "hi-IN" : "en-IN";
    const voices = window.speechSynthesis.getVoices();
    const female = /female|heera|neerja|kalpana|swara|veena|zira|samantha|google/i;
    u.voice = voices.find((v) => v.lang === u.lang && female.test(v.name)) || voices.find((v) => v.lang === u.lang) || null;
    u.rate = 1; u.pitch = 1.05;
    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [msgs.length, speakOn]);

  const send = useCallback(async (raw: string) => {
    const message = raw.trim().slice(0, 500);
    if (!message || busy) return;
    const history = msgs.slice(-10).map((m) => ({ role: m.role === "bot" ? "assistant" as const : "user" as const, content: m.text.slice(0, 2000) }));
    setMsgs((m) => [...m, { role: "user", text: message }]);
    setInput(""); setBusy(true);
    let bot: Msg = { role: "bot", text: FALLBACK, cta: true };
    try {
      const res = await fetch("/api/gemini", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message, history }) });
      const d = await res.json();
      if (d?.ok && d.text) bot = { role: "bot", text: d.text, cta: !!d.showCta };
    } catch { /* fallback stays */ }
    setReveal(0); setBusy(false); setMsgs((m) => [...m, bot]);
  }, [busy, msgs]);

  const state = busy ? "think" : typing || speaking ? "talk" : "idle";
  const listening = open && !busy && input.length > 0;

  return (
    <div className={`v2-cc${open ? " open" : ""}`}>
      <div className="v2-cc-panel" role="dialog" aria-label="Chat with Sutra" aria-hidden={!open}>
        <header className="v2-cc-head">
          <SutraAvatar cls={`sm ${state}`} listen={listening} />
          <div><b>Sutra</b><small><i /> SystemFriendly Labs assistant</small></div>
          {canSpeak && (
            <button type="button" className="v2-cc-sound" aria-pressed={speakOn} aria-label={speakOn ? "Turn voice off" : "Read replies aloud"} title={speakOn ? "Voice on" : "Read replies aloud"} onClick={() => { if (speakOn) stopSpeech(); setSpeakOn((v) => !v); }}>{speakOn ? "🔊" : "🔈"}</button>
          )}
          <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
        </header>

        <div className="v2-cc-body" ref={scroller} aria-live="polite">
          {msgs.length === 0 && (
            <div className="v2-cc-hello">
              <SutraAvatar cls={`lg ${state}`} listen={listening} />
              <h3>Hello. I&rsquo;m <em>Sutra.</em></h3>
              <p>Ask me about our products, services or how a project with us works.</p>
              <div className="v2-cc-chips">
                {CHIPS.map((c) => (<button key={c} type="button" onClick={() => send(c)}>{c}</button>))}
              </div>
            </div>
          )}
          {msgs.map((m, i) => {
            const isLast = i === msgs.length - 1;
            return (
              <div key={i} className={`v2-cc-msg ${m.role}`}>
                {m.role === "bot" ? <Rich text={m.text} count={isLast ? reveal : 9999} /> : m.text}
                {m.role === "bot" && m.cta && (!isLast || !typing) && (
                  <a className="v2-cc-cta" href={v2Href("/contact")}>Talk to the team →</a>
                )}
              </div>
            );
          })}
          {busy && <div className="v2-cc-msg bot dots" aria-label="Sutra is thinking"><i /><i /><i /></div>}
        </div>

        <form className="v2-cc-form" onSubmit={(e) => { e.preventDefault(); send(input); }}>
          <input ref={inputRef} value={input} maxLength={500} onChange={(e) => setInput(e.target.value)} placeholder="Ask anything about SystemFriendly Labs" aria-label="Your message" />
          <button type="submit" disabled={busy || !input.trim()} aria-label="Send">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
        </form>
      </div>

      <button type="button" className="v2-cc-launch" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close chat" : "Chat with Sutra"} aria-expanded={open}>
        <SutraAvatar cls={`${state}`} wave={wave && !open} />
        {nudge && !open && <span className="v2-cc-nudge">Ask Sutra</span>}
      </button>
    </div>
  );
}
