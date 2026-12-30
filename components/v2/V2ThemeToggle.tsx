"use client";
import { useEffect, useState } from "react";

const KEY = "sfl-theme";

export default function V2ThemeToggle() {
  const [light, setLight] = useState(true);
  useEffect(() => {
    setLight(document.querySelector(".v2-root")?.getAttribute("data-theme") !== "dark");
  }, []);
  function flip() {
    const next = light ? "dark" : "light";
    document.querySelector(".v2-root")?.setAttribute("data-theme", next);
    try { localStorage.setItem(KEY, next); } catch { /* ignore */ }
    setLight(!light);
  }
  return (
    <button type="button" className="v2-theme-btn" onClick={flip} aria-label={light ? "Switch to dark theme" : "Switch to light theme"} title={light ? "Dark theme" : "Light theme"}>
      <svg className="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
      <svg className="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
    </button>
  );
}
