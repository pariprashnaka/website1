"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { v2Href } from "./v2-nav-data";
import { CHAPTERS, chapterOf } from "./v2-blog-topics";
import type { V2BlogItem } from "./V2BlogList";

type Doc = { title: string; description: string; date: string; author: string; readingTime: string; html: string };
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default function V2BlogBook({ posts }: { posts: V2BlogItem[] }) {
  const [slug, setSlug] = useState<string | null>(null);
  const [doc, setDoc] = useState<Doc | null>(null);
  const [err, setErr] = useState(false);
  const [open, setOpen] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const [mobilePage, setMobilePage] = useState(false);
  const cache = useRef<Record<string, Doc>>({});
  const curSlug = useRef<string | null>(null);
  const page = useRef<HTMLDivElement>(null);

  // chapters in reading order, each with its posts; page numbers run through the whole book
  const book = useMemo(() => {
    let n = 0;
    return CHAPTERS.map((c, i) => ({
      ...c, roman: ROMAN[i],
      items: posts.filter((p) => chapterOf(p.tags) === c.name).map((p) => ({ ...p, no: ++n })),
    })).filter((c) => c.items.length);
  }, [posts]);
  const flat = useMemo(() => book.flatMap((c) => c.items.map((p) => ({ ...p, chapter: c.name, roman: c.roman }))), [book]);
  const idx = flat.findIndex((p) => p.slug === slug);
  const cur = idx >= 0 ? flat[idx] : null;
  const ql = q.trim().toLowerCase();

  const load = useCallback((s: string) => {
    curSlug.current = s; setSlug(s); setMobilePage(true); setErr(false);
    try { history.replaceState(null, "", `#${s}`); } catch {}
    if (cache.current[s]) { setDoc(cache.current[s]); return; }
    setDoc(null);
    fetch(`/api/blog/${s}`).then((r) => (r.ok ? r.json() : Promise.reject())).then((d: Doc) => { cache.current[s] = d; if (curSlug.current === s) setDoc(d); }).catch(() => setErr(true));
  }, []);

  useEffect(() => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h && posts.some((p) => p.slug === h)) load(h);
  }, [posts, load]);
  useEffect(() => { if (cur && !open.includes(cur.chapter)) setOpen((o) => [...o, cur.chapter]); }, [cur]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { page.current?.scrollTo({ top: 0 }); }, [slug]);

  const toggle = (n: string) => setOpen((o) => (o.includes(n) ? o.filter((x) => x !== n) : [...o, n]));
  const prev = idx > 0 ? flat[idx - 1] : null;
  const next = idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null;

  return (
    <div className={`bk${mobilePage ? " on-page" : ""}`}>
      <div className="bk-book">
        <aside className="bk-toc" aria-label="Contents">
          <p className="bk-k">Notes from the build</p>
          <h2>Contents</h2>
          <input type="search" className="bk-find" placeholder={`Find in ${posts.length} articles`} value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="bk-scroll">
            {book.map((c) => {
              const items = ql ? c.items.filter((p) => p.title.toLowerCase().includes(ql) || p.description.toLowerCase().includes(ql)) : c.items;
              if (!items.length) return null;
              const isOpen = !!ql || open.includes(c.name);
              return (
                <section key={c.name} className="bk-ch">
                  <button className="bk-ch-h" aria-expanded={isOpen} onClick={() => toggle(c.name)}>
                    <span className="r">{c.roman}.</span><span className="t">{c.name}</span><span className="n">{items.length}</span>
                  </button>
                  {isOpen && (
                    <ol>
                      {items.map((p) => (
                        <li key={p.slug}>
                          <a href={`#${p.slug}`} className={p.slug === slug ? "on" : ""} onClick={(e) => { e.preventDefault(); load(p.slug); }}>
                            <span className="tt">{p.title}</span><span className="dots" aria-hidden="true" /><span className="pg">{p.no}</span>
                          </a>
                        </li>
                      ))}
                    </ol>
                  )}
                </section>
              );
            })}
            {ql && !flat.some((p) => p.title.toLowerCase().includes(ql) || p.description.toLowerCase().includes(ql)) && <p className="bk-none">Nothing matches that.</p>}
          </div>
        </aside>

        <div className="bk-spine" aria-hidden="true" />

        <article className="bk-page" ref={page}>
          <button className="bk-back" onClick={() => setMobilePage(false)}>← Contents</button>
          {!cur ? (
            <div className="bk-cover">
              <p className="bk-k">SystemFriendly Labs</p>
              <h1>Notes from<br /><em>the build.</em></h1>
              <p>{posts.length} plain-language articles on AI, automation, ERP and the software behind running a business. Choose a chapter on the left and the page opens here.</p>
              {flat[0] && <button className="bk-go" onClick={() => load(flat[0].slug)}>Start with the latest →</button>}
            </div>
          ) : (
            <>
              <p className="bk-run">{cur.roman}. {cur.chapter} <span>· page {cur.no} of {flat.length}</span></p>
              <h1 className="bk-title">{cur.title}</h1>
              {doc ? (
                <>
                  <p className="bk-meta">{doc.author} · {fmt(doc.date)} · {doc.readingTime}</p>
                  <div className="bk-body" dangerouslySetInnerHTML={{ __html: doc.html }} />
                  <p className="bk-full"><Link href={v2Href(`/blog/${cur.slug}`)}>Open this article on its own page →</Link></p>
                </>
              ) : err ? (
                <p className="bk-none">Could not load this page. <Link href={v2Href(`/blog/${cur.slug}`)}>Open it directly →</Link></p>
              ) : (
                <p className="bk-none">Turning the page…</p>
              )}
              <nav className="bk-turn" aria-label="Turn the page">
                {prev ? <button onClick={() => load(prev.slug)}>← <span>{prev.title}</span></button> : <i />}
                {next ? <button onClick={() => load(next.slug)}><span>{next.title}</span> →</button> : <i />}
              </nav>
            </>
          )}
        </article>
      </div>
    </div>
  );
}
