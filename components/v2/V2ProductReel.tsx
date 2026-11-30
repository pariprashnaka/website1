"use client";
import { useEffect, useRef, useState } from "react";

export type ReelSlide = { n: number; title: string; caption: string; src?: string | null; tall?: boolean };

export default function V2ProductReel({ name, slides }: { name: string; slides: ReelSlide[] }) {
  const items = slides.filter((s) => s.src);
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [vis, setVis] = useState(false);
  const [reduce, setReduce] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => { setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const dur = items[i]?.tall ? 6400 : 3000;
  const run = !hold && vis && !reduce;
  useEffect(() => {
    if (!run || items.length < 2) return;
    const t = setTimeout(() => setI((x) => (x + 1) % items.length), dur);
    return () => clearTimeout(t);
  }, [i, run, items.length, dur]);

  const fit = (img: HTMLImageElement) => {
    const card = img.parentElement;
    if (card) img.style.setProperty("--pan", `${Math.min(0, card.clientHeight - img.clientHeight)}px`);
  };

  if (items.length === 0) return null;
  const cur = items[i];

  return (
    <div ref={root} className="v2-rl" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="v2-rl-glow" aria-hidden="true" style={{ backgroundImage: `url(${cur.src})` }} />
      <div className="v2-rl-frame">
        <div className="v2-shot-bar"><i /><i /><i /><span>{name}</span></div>
        <div className="v2-rl-stage" ref={stage}>
          <div className="v2-rl-track" style={{ transform: `translateX(${14 - i * 76}%)` }}>
            {items.map((s, k) => (
              <figure key={s.n} className={`v2-rl-card${k === i ? " act" : ""}${s.tall ? " tall" : ""}`} onClick={() => { setI(k); setHold(true); }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src ?? undefined} alt={`${name}: ${s.title}`} loading={k < 2 ? "eager" : "lazy"} onLoad={(e) => s.tall && fit(e.currentTarget)} />
                <figcaption><em>{String(k + 1).padStart(2, "0")}</em>{s.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <ol className="v2-reel-seg" aria-label={`${name} walkthrough`}>
          {items.map((s, k) => (
            <li key={s.n}>
              <button type="button" aria-label={s.title} aria-current={k === i} onClick={() => { setI(k); setHold(true); }} className={k < i ? "done" : k === i ? "on" : ""}>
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
