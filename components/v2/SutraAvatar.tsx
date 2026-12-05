"use client";
import { useEffect, useRef, useState } from "react";

/** Clip segments (seconds) inside sutra.webm. Idle = frozen first frame. */
const SEG = { wave: [0.8, 2.1], wink: [2.3, 3.0], talk: [6.0, 8.2] } as const;

/** Sutra: an original illustrated assistant figure. Interactive: eyes and head follow the pointer,
 *  she waves (wave), leans in while the visitor types (listen), and her mouth moves while replying. */
export default function SutraAvatar({ cls, listen, wave }: { cls: string; listen?: boolean; wave?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const vref = useRef<HTMLVideoElement>(null);
  const [vid, setVid] = useState(false);   // video element mounted
  const [ready, setReady] = useState(false); // video has a frame to show
  const mode = wave ? "wave" : /\b(talk|think)\b/.test(cls) ? "talk" : "idle";
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const playRef = useRef<(n: "wave" | "wink" | "talk" | "idle") => void>(() => {});

  // Use the animated clip where alpha WebM is supported (not Safari), after the page is idle.
  useEffect(() => {
    const ua = navigator.userAgent;
    const safari = /^((?!chrome|android|crios|fxios).)*safari/i.test(ua);
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (safari || nav.connection?.saveData || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setVid(true), 2500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const v = vref.current, el = ref.current;
    if (!v || !el) return;
    let raf = 0, seg: readonly [number, number] | null = null, loop = false, name = "idle", visible = false, winkT = 0;
    const tick = () => {
      raf = 0;
      if (seg && v.currentTime >= seg[1]) {
        if (loop) v.currentTime = seg[0];
        else { go(modeRef.current === "wave" ? "idle" : modeRef.current); return; }
      }
      if (seg) raf = requestAnimationFrame(tick);
    };
    const go = (n: string) => {
      if (!visible) return;
      name = n;
      if (n === "idle") { seg = null; v.pause(); try { v.currentTime = 0; } catch {} return; }
      const sg = SEG[n as keyof typeof SEG];
      seg = sg; loop = n === "talk";
      try { v.currentTime = sg[0]; } catch {}
      v.play().catch(() => {});
      if (!raf) raf = requestAnimationFrame(tick);
    };
    playRef.current = (n) => { if (n !== "idle" && modeRef.current === "talk" && n !== "talk") return; go(n); };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) { v.preload = "auto"; if (!v.src) v.src = "/sutra/sutra.webm"; go(modeRef.current === "idle" && el.classList.contains("lg") ? "wave" : modeRef.current); }
      else { v.pause(); seg = null; }
    });
    io.observe(el);
    const onReady = () => { v.currentTime = 0; setReady(true); };
    v.addEventListener("loadeddata", onReady, { once: true });
    // occasional wink while idle
    const schedule = () => { winkT = window.setTimeout(() => { if (visible && modeRef.current === "idle") go("wink"); schedule(); }, 5000 + Math.random() * 5000); };
    schedule();
    return () => { io.disconnect(); clearTimeout(winkT); if (raf) cancelAnimationFrame(raf); };
  }, [vid]);

  useEffect(() => { playRef.current(mode); }, [mode]);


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
    <span ref={ref} className={`v2-orb av ${cls}${listen ? " listen" : ""}${wave ? " wave" : ""}${ready ? " vid" : ""}`} aria-hidden="true" onPointerEnter={() => playRef.current("wave")} onPointerDown={() => playRef.current("wink")}>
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
        {vid && <video ref={vref} className="sa-vid" muted playsInline loop={false} preload="none" tabIndex={-1} />}
        <span className="sa-wave">👋</span>
      </span>
    </span>
  );
}
