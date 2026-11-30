"use client";
import { useCallback, useEffect, useRef, useState } from "react";

export type ReelSlide = { n: number; title: string; caption: string; src?: string | null; tall?: boolean };

export default function V2ProductReel({ name, slides }: { name: string; slides: ReelSlide[] }) {
  const items = slides.filter((s) => s.src);
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(-1);
  const go = useCallback((n: number) => { setI((c) => { setPrev(c); return n; }); }, []);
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

  const dur = items[i]?.tall ? 6200 : 3200;
  useEffect(() => {
    if (!vis || hold || reduce || items.length < 2) return;
    const t = setTimeout(() => go((i + 1) % items.length), dur);
    return () => clearTimeout(t);
  }, [i, vis, hold, reduce, items.length, dur, go]);

  const measure = useCallback((img: HTMLImageElement) => {
    const st = stage.current;
    if (!st) return;
    img.style.setProperty("--pan", `${Math.min(0, st.clientHeight - img.clientHeight)}px`);
  }, []);

  if (items.length === 0) return null;
  const cur = items[i];

  return (
    <div ref={root} className="v2-reel" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="v2-reel-glow" aria-hidden="true" style={{ backgroundImage: `url(${cur.src})` }} />
      <div className="v2-reel-frame">
        <div className="v2-shot-bar"><i /><i /><i /><span>{name}</span></div>
        <div className="v2-reel-stage" ref={stage}>
          <div key={cur.n} className="v2-reel-tag"><em>{String(i + 1).padStart(2, "0")}</em>{cur.title}</div>
          {items.map((s, k) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={s.n}
              src={s.src ?? undefined}
              alt={`${name}: ${s.title}`}
              loading={k === 0 ? "eager" : "lazy"}
              className={`v2-reel-img${s.tall ? " tall" : ""}${k === i ? " on" : k === prev ? " prev" : ""}`}
              style={s.tall && k === i && !hold ? { animationDuration: `${dur}ms` } : undefined}
              onLoad={(e) => s.tall && measure(e.currentTarget)}
            />
          ))}
        </div>
        <ol className="v2-reel-seg" aria-label={`${name} walkthrough`}>
          {items.map((s, k) => (
            <li key={s.n}>
              <button type="button" aria-label={s.title} aria-current={k === i} onClick={() => { go(k); setHold(true); }} className={k < i ? "done" : k === i ? "on" : ""}>
                <i className={k === i && !hold && vis && !reduce ? "run" : ""} style={k === i && !hold && vis && !reduce ? { animationDuration: `${dur}ms` } : undefined} />
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p key={cur.n} className="v2-reel-cap"><strong>{cur.title}.</strong> {cur.caption}</p>
    </div>
  );
}
