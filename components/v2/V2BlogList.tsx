"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { v2Href } from "./v2-nav-data";
import { TRAILS } from "./v2-blog-trails";

export type V2BlogItem = {
  slug: string;
  title: string;
  description: string;
  dateLabel: string;
  readingTime: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
};

const PAGE = 12;

type View = { k: "home" } | { k: "trail"; id: string } | { k: "all" };

export default function V2BlogList({ posts }: { posts: V2BlogItem[]; tags?: string[] }) {
  const [view, setView] = useState<View>({ k: "home" });
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(PAGE);
  const [seen, setSeen] = useState<string[]>([]);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try { setSeen(JSON.parse(localStorage.getItem("sfl-blog-seen") || "[]")); } catch {}
  }, []);
  const mark = (slug: string) => {
    try {
      const n = Array.from(new Set([...seen, slug]));
      localStorage.setItem("sfl-blog-seen", JSON.stringify(n));
    } catch {}
  };

  const bySlug = useMemo(() => Object.fromEntries(posts.map((p) => [p.slug, p])), [posts]);
  const q = query.trim().toLowerCase();
  const found = useMemo(
    () => (q ? posts.filter((p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)) : []),
    [posts, q]
  );
  const go = (v: View) => {
    setView(v); setQuery(""); setShown(PAGE);
    requestAnimationFrame(() => top.current?.scrollIntoView({ block: "start", behavior: "smooth" }));
  };
  const trail = view.k === "trail" ? TRAILS.find((t) => t.id === view.id) : undefined;
  const steps = trail ? trail.slugs.map((s) => bySlug[s]).filter(Boolean) : [];
  const doneCount = steps.filter((p) => seen.includes(p.slug)).length;

  const Row = ({ p, i, onOpen }: { p: V2BlogItem; i?: number; onOpen?: () => void }) => (
    <li>
      <Link href={v2Href(`/blog/${p.slug}`)} className={`v2-jr-row${seen.includes(p.slug) ? " seen" : ""}`} onClick={() => { mark(p.slug); onOpen?.(); }}>
        <span className="v2-jr-no">{i === undefined ? "" : String(i + 1).padStart(2, "0")}</span>
        <span className="v2-jr-body">
          <h3>{p.title}</h3>
          <p>{p.description}</p>
        </span>
        <span className="v2-jr-side">{p.dateLabel}<br />{p.readingTime}</span>
      </Link>
    </li>
  );

  return (
    <div className="v2-jr" ref={top}>
      <div className="v2-jr-ask">
        <p className="v2-jr-kick">{trail ? "A reading trail" : "Ask first"}</p>
        <h2>{trail ? trail.q : view.k === "all" ? "Every article." : "What are you trying to figure out?"}</h2>
        {trail && <p className="v2-jr-intro">{trail.intro}</p>}
        <label className="v2-jr-big">
          <span className="v2-sr">Search articles</span>
          <input type="search" placeholder={`Or search all ${posts.length} articles`} value={query} onChange={(e) => { setQuery(e.target.value); }} />
        </label>
        {(view.k !== "home" || q) && <button className="v2-jr-back" onClick={() => go({ k: "home" })}>← All questions</button>}
      </div>

      {q ? (
        <section className="v2-jr-sec one">
          {found.length ? <ol>{found.slice(0, 20).map((p) => <Row key={p.slug} p={p} />)}</ol> : <p className="v2-blog-empty">Nothing matches “{query.trim()}”. Try a different word, or pick a question below.</p>}
        </section>
      ) : view.k === "home" ? (
        <>
          <ul className="v2-jr-qs">
            {TRAILS.map((t, i) => (
              <li key={t.id}>
                <button onClick={() => go({ k: "trail", id: t.id })}>
                  <span className="n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="t">{t.q}</span>
                  <span className="c">{t.slugs.length} reads <i>→</i></span>
                </button>
              </li>
            ))}
          </ul>
          <section className="v2-jr-sec one">
            <header className="v2-jr-hd"><h2>Newest</h2><button onClick={() => go({ k: "all" })}>All {posts.length} articles →</button></header>
            <ol>{posts.slice(0, 3).map((p) => <Row key={p.slug} p={p} />)}</ol>
          </section>
        </>
      ) : trail ? (
        <section className="v2-jr-sec one">
          <div className="v2-jr-prog" aria-label={`${doneCount} of ${steps.length} read`}>
            <i style={{ width: `${(doneCount / Math.max(1, steps.length)) * 100}%` }} />
            <span>{doneCount} of {steps.length} read</span>
          </div>
          <ol>{steps.map((p, i) => <Row key={p.slug} p={p} i={i} />)}</ol>
          <div className="v2-jr-next">
            {TRAILS.filter((t) => t.id !== trail.id).slice(0, 3).map((t) => (
              <button key={t.id} onClick={() => go({ k: "trail", id: t.id })}>Next question: <b>{t.q}</b></button>
            ))}
          </div>
        </section>
      ) : (
        <section className="v2-jr-sec one">
          <ol>{posts.slice(0, shown).map((p) => <Row key={p.slug} p={p} />)}</ol>
          {posts.length > shown && <button className="v2-jr-more" onClick={() => setShown(shown + PAGE)}>Show more · {posts.length - shown} left</button>}
        </section>
      )}
    </div>
  );
}
