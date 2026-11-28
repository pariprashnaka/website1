"use client";
import { useEffect, useRef, useState } from "react";

export default function V2Strike({ items }: { items: string[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <ul ref={ref} className={`v2-ab-no${on ? " in" : ""}`}>
      {items.map((t, i) => (<li key={t} style={{ ["--d" as string]: `${i * 0.35}s` }}><s>{t}</s></li>))}
    </ul>
  );
}
