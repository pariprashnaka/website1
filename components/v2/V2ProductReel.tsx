"use client";
import { useEffect, useRef, useState } from "react";

export type ReelSlide = { n: number; title: string; caption: string; src?: string | null; tall?: boolean; wide?: boolean };

export default function V2ProductReel({ name, slides }: { name: string; slides: ReelSlide[] }) {
  const items = slides.filter((s) => s.src);
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [hold, setHold] = useState(false);
  const [vis, setVis] = useState(false);
  const [reduce, setReduce] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => { setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (n: number) => { setPrev(i); setI(n); };
  const dur = items[i]?.tall ? 5600 : 3400;
  const run = !hold && vis && !reduce;
  useEffect(() => {
    if (!run || items.length < 2) return;
    const t = setTimeout(() => { setPrev(i); setI((i + 1) % items.length); }, dur);
    return () => clearTimeout(t);
  }, [i, run, items.length, dur]);

  const fit = (img: HTMLImageElement) => {
    const st = img.parentElement;
    if (st) img.style.setProperty("--pan", `${Math.min(0, st.clientHeight - img.offsetTop * 2 - img.clientHeight)}px`);
  };

  useEffect(() => {
    const all = () => root.current?.querySelectorAll<HTMLImageElement>("img.pan").forEach((m) => m.complete && fit(m));
    all();
    const t = setTimeout(all, 300);
    window.addEventListener("resize", all);
    return () => { clearTimeout(t); window.removeEventListener("resize", all); };
  }, [i]);

  if (items.length === 0) return null;
  const cur = items[i];

  return (
    <div ref={root} className="v2-rs" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="v2-rs-glow" aria-hidden="true" style={{ backgroundImage: `url(${cur.src})` }} />
      <div className="v2-rl-frame">
        <div className="v2-shot-bar"><i /><i /><i /><span>{name}</span></div>
        <div className="v2-rs-stage">
          {items.map((s, k) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={s.n}
              src={s.src ?? undefined}
              alt={`${name} ${s.title} screen: ${s.caption}`}
              title={`${name} — ${s.title}`}
              loading={k < 2 ? "eager" : "lazy"}
              className={`v2-rs-page${s.tall ? " pan" : ""}${s.wide ? " wide" : ""}${k === i ? " on" : k === prev ? " out" : ""}`}
              style={s.tall && k === i && run ? { animationDuration: `${Math.max(dur - 1400, 2500)}ms` } : undefined}
              onLoad={(e) => s.tall && fit(e.currentTarget)}
            />
          ))}
          <div key={cur.n} className="v2-rl-card-tag v2-rs-tag"><em>{String(i + 1).padStart(2, "0")}</em>{cur.title}</div>
        </div>
        <ol className="v2-reel-seg" aria-label={`${name} walkthrough`}>
          {items.map((s, k) => (
            <li key={s.n}>
              <button type="button" aria-label={s.title} aria-current={k === i} onClick={() => { go(k); setHold(true); }} className={k < i ? "done" : k === i ? "on" : ""}>
                <i className={k === i && run ? "run" : ""} style={k === i && run ? { animationDuration: `${dur}ms` } : undefined} />
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p key={cur.n} className="v2-reel-cap"><strong>{cur.title}.</strong> {cur.caption}</p>
    </div>
  );
}
