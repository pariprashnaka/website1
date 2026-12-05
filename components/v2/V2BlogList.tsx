"use client";
import { useMemo, useState } from "react";
import { Link } from "@/i18n/navigation";
import { v2Href } from "./v2-nav-data";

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

const ALL = "All";

/** Six reader-facing topics, derived from the post tags (first match wins). */
const TOPICS: { name: string; blurb: string; tags: string[] }[] = [
  { name: "Compliance & money", blurb: "GST, payroll, payments and the rules that touch your books.", tags: ["GST & Tax", "Compliance", "Finance", "UPI", "Payments", "HR & Payroll", "India"] },
  { name: "Security & trust", blurb: "Keeping business data, and your customers, safe.", tags: ["Security"] },
  { name: "AI, explained", blurb: "What AI can and cannot do for a small business.", tags: ["AI Solutions"] },
  { name: "Buying software", blurb: "Cost, build-versus-buy and how to choose well.", tags: ["SaaS Development", "Web Development", "Cloud Engineering", "Business"] },
  { name: "Running operations", blurb: "Inventory, automation and the daily work of a business.", tags: [] },
];
const topicOf = (p: V2BlogItem) => TOPICS.find((t) => t.tags.some((x) => p.tags.includes(x)))?.name ?? "Running operations";

const PAGE = 12;
const LATEST = 6;
const ARCHIVE = "__all";

export default function V2BlogList({ posts }: { posts: V2BlogItem[]; tags?: string[] }) {
  const [topic, setTopic] = useState(ALL); // ALL = home, ARCHIVE = every article, else a topic name
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(PAGE);

  const q = query.trim().toLowerCase();
  const home = topic === ALL && !q;
  const list = useMemo(
    () => posts.filter((p) => (topic === ALL || topic === ARCHIVE || topicOf(p) === topic) && (!q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))),
    [posts, topic, q]
  );
  const counts = useMemo(() => Object.fromEntries(TOPICS.map((t) => [t.name, posts.filter((p) => topicOf(p) === t.name).length])), [posts]);
  const go = (t: string) => { setTopic(t); setShown(PAGE); setQuery(""); };
  const featured = home ? posts[0] : undefined;
  const rows = home ? posts.slice(1, 1 + LATEST) : list.slice(0, shown);
  const title = q ? `Results for “${query.trim()}”` : topic === ARCHIVE ? "All articles" : topic !== ALL ? topic : "Latest";
  const blurb = TOPICS.find((t) => t.name === topic)?.blurb;

  const Row = ({ p, i }: { p: V2BlogItem; i: number }) => (
    <li>
      <Link href={v2Href(`/blog/${p.slug}`)} className="v2-jr-row">
        <span className="v2-jr-no">{String(i + 1).padStart(2, "0")}</span>
        <span className="v2-jr-body">
          <h3>{p.title}</h3>
          <p>{p.description}</p>
        </span>
        <span className="v2-jr-side">{p.dateLabel}<br />{p.readingTime}</span>
      </Link>
    </li>
  );

  return (
    <div className="v2-jr">
      <div className="v2-jr-tools">
        <nav className="v2-jr-crumb" aria-label="Breadcrumb">
          <button className={home ? "on" : ""} onClick={() => go(ALL)}>Journal</button>
          {!home && <span> / {q ? "Search" : topic === ARCHIVE ? "All articles" : topic}</span>}
        </nav>
        <label className="v2-jr-search">
          <span className="v2-sr">Search articles</span>
          <input type="search" placeholder={`Search ${posts.length} articles`} value={query} onChange={(e) => { setQuery(e.target.value); setShown(PAGE); }} />
        </label>
      </div>

      {featured && (
        <Link href={v2Href(`/blog/${featured.slug}`)} className="v2-jr-lead">
          <span className="v2-jr-kick">Latest · {topicOf(featured)}</span>
          <h2>{featured.title}</h2>
          <p>{featured.description}</p>
          <span className="v2-jr-meta">{featured.dateLabel} · {featured.readingTime} · <b>Read the article →</b></span>
        </Link>
      )}

      <section className="v2-jr-sec">
        <header>
          <h2>{home ? "Newest" : title}</h2>
          <p>{home ? "The last few things we wrote." : blurb ?? `${list.length} article${list.length === 1 ? "" : "s"}`}</p>
        </header>
        <div>
          {rows.length ? <ol>{rows.map((p, i) => <Row key={p.slug} p={p} i={i} />)}</ol> : <p className="v2-blog-empty">No articles match that. Try another word or topic.</p>}
          {!home && list.length > shown && (
            <button className="v2-jr-more" onClick={() => setShown(shown + PAGE)}>Show more · {list.length - shown} left</button>
          )}
        </div>
      </section>

      {home && (
        <section className="v2-jr-doors" aria-label="Browse by topic">
          <h2>Browse by topic</h2>
          <div>
            {TOPICS.map((t) => (
              <button key={t.name} onClick={() => go(t.name)}>
                <span>{t.name}<sup>{counts[t.name]}</sup></span>
                <small>{t.blurb}</small>
              </button>
            ))}
            <button onClick={() => go(ARCHIVE)} className="all">
              <span>All {posts.length} articles →</span>
              <small>The full archive, newest first.</small>
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
