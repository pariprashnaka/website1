export default function V2Beliefs({ items }: { items: { k: string; d: string }[] }) {
  return (
    <ol className="v2-bg" aria-label="What we believe">
      {items.map((it, i) => (
        <li key={it.k} className="v2-bg-card">
          <span className="v2-bg-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <h3>{it.k}</h3>
          <p>{it.d}</p>
        </li>
      ))}
    </ol>
  );
}
