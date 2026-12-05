"use client";
import { useEffect, useRef } from "react";

/** Sutra: an original illustrated assistant figure. Interactive: eyes and head follow the pointer,
 *  she waves (wave), leans in while the visitor types (listen), and her mouth moves while replying. */
export default function SutraAvatar({ cls, listen, wave }: { cls: string; listen?: boolean; wave?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);


  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0, px = 0, py = 0;
    const apply = () => {
      raf = 0;
      if (!el.offsetParent) return;
      const r = el.getBoundingClientRect();
      const dx = (px - (r.left + r.width / 2)) / 260;
      const dy = (py - (r.top + r.height * 0.4)) / 260;
      const c = (v: number) => Math.max(-1, Math.min(1, v));
      el.style.setProperty("--gx", c(dx).toFixed(2));
      el.style.setProperty("--gy", c(dy).toFixed(2));
    };
    const move = (e: PointerEvent) => { px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(apply); };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { window.removeEventListener("pointermove", move); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <span ref={ref} className={`v2-orb av ${cls}${listen ? " listen" : ""}${wave ? " wave" : ""}`} aria-hidden="true">
      <span className="sa-stage">
        <img className="sa-base" src="/sutra/sutra.webp" alt="" draggable={false} />
        <span className="sa-eye" style={{ left: "35.4%", top: "40.9%", width: "16.2%", height: "8.9%" }}>
          <img src="/sutra/sutra.webp" alt="" draggable={false} style={{ width: "617.28%", left: "-218.52%", top: "-459.55%" }} />
        </span>
        <span className="sa-eye" style={{ left: "54.3%", top: "39.6%", width: "16.2%", height: "8.9%" }}>
          <img src="/sutra/sutra.webp" alt="" draggable={false} style={{ width: "617.28%", left: "-335.19%", top: "-444.94%" }} />
        </span>
        <span className="sa-lid" style={{ left: "39.7%", top: "43.1%", width: "7.6%", height: "4.6%" }} />
        <span className="sa-lid" style={{ left: "58.6%", top: "41.8%", width: "7.6%", height: "4.6%" }} />
        <span className="sa-mouth" style={{ left: "47.7%", top: "57.3%", width: "14.9%", height: "6.2%" }}>
          <img src="/sutra/sutra.webp" alt="" draggable={false} style={{ width: "671.14%", left: "-320.13%", top: "-924.19%" }} />
        </span>
        <span className="sa-wave">👋</span>
      </span>
    </span>
  );
}
