"use client";
import { useEffect, useId, useRef } from "react";

/** Sutra: an original illustrated assistant figure. Interactive: eyes and head follow the pointer,
 *  she waves (wave), leans in while the visitor types (listen), and her mouth moves while replying. */
export default function SutraAvatar({ cls, listen, wave }: { cls: string; listen?: boolean; wave?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const u = useId().replace(/:/g, "");
  const id = (n: string) => `sa-${n}-${u}`;
  const ref_ = (n: string) => `url(#${id(n)})`;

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
      <svg viewBox="0 0 100 120" focusable="false">
        <defs>
          <radialGradient id={id("skin")} cx="38%" cy="28%" r="85%"><stop offset="0" stopColor="#ffe6cc" /><stop offset=".55" stopColor="#f4b88e" /><stop offset="1" stopColor="#d98e63" /></radialGradient>
          <linearGradient id={id("hair")} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a3330" /><stop offset=".45" stopColor="#24150f" /><stop offset="1" stopColor="#100807" /></linearGradient>
          <linearGradient id={id("jacket")} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a5aa0" /><stop offset="1" stopColor="#1b2144" /></linearGradient>
          <linearGradient id={id("scarf")} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffb870" /><stop offset="1" stopColor="#e5660f" /></linearGradient>
          <radialGradient id={id("iris")} cx="50%" cy="40%" r="60%"><stop offset="0" stopColor="#b9733a" /><stop offset=".7" stopColor="#6b3a18" /><stop offset="1" stopColor="#2b1608" /></radialGradient>
          <linearGradient id={id("lip")} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e98577" /><stop offset="1" stopColor="#b8453f" /></linearGradient>
          <radialGradient id={id("blush")} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ff8f86" stopOpacity=".55" /><stop offset="1" stopColor="#ff8f86" stopOpacity="0" /></radialGradient>
          <linearGradient id={id("gear")} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#58629a" /><stop offset="1" stopColor="#262c52" /></linearGradient>
        </defs>
        <g className="av-bob">
          <g className="av-head" transform="translate(0 6)">
            <path d="M17 56 Q6 6 50 4 Q94 6 83 56 Q90 94 66 106 L34 106 Q10 94 17 56Z" fill={ref_("hair")} />
          </g>
          <path d="M2 124 Q2 93 34 87 L66 87 Q98 93 98 124Z" fill={ref_("jacket")} />
          <path d="M34 87 Q40 100 50 102 Q60 100 66 87" fill="none" stroke="#12163a" strokeOpacity=".5" strokeWidth="2" />
          <path d="M62 87 Q85 96 89 124 L72 124 Q68 104 52 94Z" fill={ref_("scarf")} />
          <path d="M66 92 Q78 100 80 116" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M24 94 Q20 108 22 122" fill="none" stroke="#7f8fd6" strokeOpacity=".35" strokeWidth="2" strokeLinecap="round" />
          <g className="av-arm">
            <path d="M14 108 Q8 84 14 66" fill="none" stroke={ref_("jacket")} strokeWidth="11" strokeLinecap="round" />
            <g className="av-hand">
              <ellipse cx="14" cy="58" rx="6.5" ry="8" fill={ref_("skin")} />
              <ellipse cx="8.5" cy="56" rx="2.6" ry="4.6" fill={ref_("skin")} transform="rotate(-18 8.5 56)" />
            </g>
          </g>
          <rect x="42" y="70" width="16" height="20" rx="6" fill={ref_("skin")} />
          <ellipse cx="50" cy="84" rx="14" ry="5" fill="#a8623a" opacity=".35" />
          <path d="M38 87 L50 102 L62 87 Q50 92 38 87Z" fill={ref_("skin")} />
          <g className="av-head" transform="translate(0 6)">
            <ellipse cx="30.5" cy="54" rx="3.2" ry="5" fill={ref_("skin")} />
            <ellipse cx="69.5" cy="54" rx="3.2" ry="5" fill={ref_("skin")} />
            <path d="M29 50 Q29 26 50 25 Q71 26 71 50 Q71 66 62 72 Q50 78 38 72 Q29 66 29 50Z" fill={ref_("skin")} />
            <path d="M33 66 Q50 82 67 66 Q60 76 50 77 Q40 76 33 66Z" fill="#c8794d" opacity=".25" />
            <g className="av-feat">
              <ellipse cx="36" cy="60" rx="6" ry="4" fill={ref_("blush")} />
              <ellipse cx="64" cy="60" rx="6" ry="4" fill={ref_("blush")} />
              <path className="av-brows" d="M34 40 Q39 36.8 45.5 39 M54.5 39 Q61 36.8 66 40" fill="none" stroke="#3a2219" strokeWidth="1.5" strokeLinecap="round" />
              <ellipse cx="41" cy="50" rx="6" ry="6.8" fill="#fff" />
              <ellipse cx="59" cy="50" rx="6" ry="6.8" fill="#fff" />
              <g className="av-gaze">
                <circle cx="41" cy="50.6" r="4.4" fill={ref_("iris")} />
                <circle cx="59" cy="50.6" r="4.4" fill={ref_("iris")} />
                <circle cx="41" cy="50.6" r="2.1" fill="#120804" />
                <circle cx="59" cy="50.6" r="2.1" fill="#120804" />
                <circle cx="39.4" cy="48.8" r="1.5" fill="#fff" />
                <circle cx="57.4" cy="48.8" r="1.5" fill="#fff" />
                <circle cx="42.6" cy="52.6" r=".75" fill="#fff" opacity=".85" />
                <circle cx="60.6" cy="52.6" r=".75" fill="#fff" opacity=".85" />
              </g>
              <path d="M34.2 49 Q41 42.6 47.8 49" fill="none" stroke="#150a07" strokeWidth="1.9" strokeLinecap="round" />
              <path d="M52.2 49 Q59 42.6 65.8 49" fill="none" stroke="#150a07" strokeWidth="1.9" strokeLinecap="round" />
              <path d="M34.4 48.4 L32.2 46.8 M65.6 48.4 L67.8 46.8" stroke="#150a07" strokeWidth="1.3" strokeLinecap="round" />
              <ellipse className="av-lid" cx="41" cy="49.2" rx="6.6" ry="7" fill={ref_("skin")} />
              <ellipse className="av-lid" cx="59" cy="49.2" rx="6.6" ry="7" fill={ref_("skin")} />
              <path d="M34.2 49.2 Q41 52 47.8 49.2 M52.2 49.2 Q59 52 65.8 49.2" fill="none" stroke="#150a07" strokeWidth="1.5" strokeLinecap="round" className="av-lid-line" />
              <path d="M49 55 Q50 58 52 58.4" fill="none" stroke="#b8714a" strokeWidth="1.3" strokeLinecap="round" opacity=".7" />
              <ellipse cx="49" cy="57.2" rx="1.2" ry=".8" fill="#fff" opacity=".35" />
              <circle cx="50" cy="38" r="1.5" fill="#d1241b" />
              <g className="av-mouth">
                <path d="M43.5 63.5 Q50 70.5 56.5 63.5 Q50 66 43.5 63.5Z" fill="#6e1f1c" />
                <path d="M43 63.4 Q46.5 62.2 50 63.2 Q53.5 62.2 57 63.4 Q50 66.2 43 63.4Z" fill={ref_("lip")} />
                <path d="M44.5 65 Q50 70 55.5 65 Q50 68.8 44.5 65Z" fill={ref_("lip")} />
                <ellipse cx="48.6" cy="63.9" rx="1.6" ry=".5" fill="#fff" opacity=".5" />
              </g>
            </g>
            <path d="M28 52 Q23 22 50 18.5 Q77 22 72 52 Q68 33 50 32 Q32 33 28 52Z" fill={ref_("hair")} />
            <path d="M30 40 Q34 24 52 21 Q42 22 36 30" fill={ref_("hair")} />
            <path d="M36 27 Q46 20 60 23" fill="none" stroke="#ffe2c2" strokeOpacity=".4" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M25 70 Q22 84 27 94" fill="none" stroke="#ffe2c2" strokeOpacity=".2" strokeWidth="2" strokeLinecap="round" />
            <path d="M27 50 Q26 25 50 24 Q74 25 73 50" fill="none" stroke={ref_("gear")} strokeWidth="3.2" strokeLinecap="round" />
            <rect x="23.5" y="46" width="7" height="13" rx="3.5" fill={ref_("gear")} />
            <rect x="69.5" y="46" width="7" height="13" rx="3.5" fill={ref_("gear")} />
            <path d="M27 58 Q29 73 43 71.5" fill="none" stroke={ref_("gear")} strokeWidth="2" strokeLinecap="round" />
            <circle cx="45" cy="71.5" r="2.8" fill={ref_("gear")} />
            <circle cx="26.5" cy="52.5" r="1" fill="#ffb870" />
            <circle cx="73.5" cy="52.5" r="1" fill="#ffb870" />
          </g>
        </g>
      </svg>
    </span>
  );
}
