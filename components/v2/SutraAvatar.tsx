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
        <span className="sa-eye" style={{ left: "37.5%", top: "36.0%", width: "9.0%", height: "6.0%" }}>
          <img src="/sutra/sutra.webp" alt="" draggable={false} style={{ width: "1111.11%", left: "-416.67%", top: "-600.00%" }} />
        </span>
        <span className="sa-eye" style={{ left: "53.8%", top: "36.0%", width: "8.6%", height: "6.0%" }}>
          <img src="/sutra/sutra.webp" alt="" draggable={false} style={{ width: "1162.79%", left: "-625.58%", top: "-600.00%" }} />
        </span>
        <span className="sa-lid" style={{ left: "38.0%", top: "36.8%", width: "7.9%", height: "4.6%" }} />
        <span className="sa-lid" style={{ left: "54.3%", top: "36.8%", width: "7.7%", height: "4.6%" }} />
        <span className="sa-mouth" style={{ left: "42.7%", top: "49.9%", width: "14.8%", height: "4.7%" }}>
          <img src="/sutra/sutra.webp" alt="" draggable={false} style={{ width: "675.68%", left: "-288.51%", top: "-1061.70%" }} />
        </span>
        <span className="sa-wave">👋</span>
      </span>
    </span>
  );
}
