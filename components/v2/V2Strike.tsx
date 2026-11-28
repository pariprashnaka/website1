"use client";
import { useEffect, useRef } from "react";

export default function V2Strike({ items }: { items: string[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const lis = Array.from(el.querySelectorAll<HTMLElement>("li"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = Math.max(1, r.height - window.innerHeight);
      const p = reduce ? 1 : Math.min(1, Math.max(0, (-r.top + window.innerHeight * 0.15) / span));
      const n = Math.round(p * lis.length * 10) / 10;
      lis.forEach((li, i) => li.classList.toggle("struck", p >= (i + 1) / (lis.length + 0.6)));
      void n;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={wrap} className="v2-strike-wrap" style={{ height: `${items.length * 38 + 60}vh` }}>
      <ul className="v2-ab-no v2-strike-stick">
        {items.map((t) => (<li key={t}><s>{t}</s></li>))}
      </ul>
    </div>
  );
}
