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

export default function V2BlogList({ posts }: { posts: V2BlogItem[]; tags?: string[] }) {
  const [topic, setTopic] = useState(ALL);
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = useMemo(
    () => posts.filter((p) => (topic === ALL || topicOf(p) === topic) && (!q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))),
    [posts, topic, q]
  );
  const featured = topic === ALL && !q ? filtered[0] : undefined;
  const rest = featured ? filtered.slice(1) : filtered;
  const counts = useMemo(() => Object.fromEntries(TOPICS.map((t) => [t.name, posts.filter((p) => topicOf(p) === t.name).length])), [posts]);
  const groups = TOPICS.map((t) => ({ ...t, items: rest.filter((p) => topicOf(p) === t.name) })).filter((g) => g.items.length);
  let n = 0;

  return (
    <div className="v2-jr">
      <div className="v2-jr-tools">
        <nav className="v2-jr-nav" aria-label="Topics">
          {[ALL, ...TOPICS.map((t) => t.name)].map((t) => (
            <button key={t} className={t === topic ? "on" : ""} aria-pressed={t === topic} onClick={() => setTopic(t)}>
              {t}
              <sup>{t === ALL ? posts.length : counts[t]}</sup>
            </button>
          ))}
        </nav>
        <label className="v2-jr-search">
          <span className="v2-sr">Search articles</span>
          <input type="search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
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

      {groups.map((g) => (
        <section key={g.name} className="v2-jr-sec">
          <header>
            <h2>{g.name}</h2>
            <p>{g.blurb}</p>
          </header>
          <ol>
            {g.items.map((p) => {
              n += 1;
              return (
                <li key={p.slug}>
                  <Link href={v2Href(`/blog/${p.slug}`)} className="v2-jr-row">
                    <span className="v2-jr-no">{String(n).padStart(2, "0")}</span>
                    <span className="v2-jr-body">
                      <h3>{p.title}</h3>
                      <p>{p.description}</p>
                    </span>
                    <span className="v2-jr-side">{p.dateLabel}<br />{p.readingTime}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      ))}

      {!groups.length && !featured && <p className="v2-blog-empty">No articles match that. Try another topic or clear the search.</p>}
    </div>
  );
}
