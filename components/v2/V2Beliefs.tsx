"use client";
import { useEffect, useRef, useState } from "react";

export default function V2Beliefs({ items }: { items: { k: string; d: string }[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [a, setA] = useState(0);
  const n = items.length;
  const pad = (i: number) => String(i + 1).padStart(2, "0");

  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(0.9999, Math.max(0, -r.top / total)) : 0;
      setA(Math.floor(p * n));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, [n]);

  const go = (i: number) => {
    const el = wrap.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (total * (i + 0.5)) / n, behavior: "smooth" });
  };

  return (
    <div ref={wrap} className="v2-bs" style={{ height: `${n * 55 + 60}vh` }}>
      <div className="v2-bs-stage">
        <div className="v2-bel">
          <ul className="v2-bel-list" aria-label="What we believe">
            {items.map((it, i) => (
              <li key={it.k}>
                <button type="button" className={a === i ? "on" : ""} aria-current={a === i} onClick={() => go(i)}>
                  <em>{pad(i)}</em><span>{it.k}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="v2-bel-panel" aria-live="polite">
            <div className="v2-bel-num" aria-hidden="true">{pad(a)}</div>
            <p key={a} className="v2-bel-text">{items[a].d}</p>
            <p key={`t${a}`} className="v2-bel-title">{items[a].k}</p>
          </div>
        </div>
        <div className="v2-bs-prog" aria-hidden="true"><i style={{ width: `${((a + 1) / n) * 100}%` }} /></div>
        <p className="v2-bs-hint" aria-hidden="true">{pad(a)} / {pad(n - 1)} · keep scrolling</p>
      </div>
    </div>
  );
}
