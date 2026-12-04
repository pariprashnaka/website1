import type { LegalDoc } from "./v2-legal-types";

export default function V2Legal({ doc }: { doc: LegalDoc }) {
  return (
    <main>
      <section className="v2-page-hero v2-cx-hero">
        <p className="v2-chapter-kicker">{doc.kicker}</p>
        <h1 className="v2-page-h1">{doc.title}</h1>
        <p className="v2-page-sub">{doc.desc}</p>
        <p className="v2-lg-meta">Last updated {doc.updated} · Effective {doc.effective} · Version {doc.version}</p>
      </section>
      <div className="v2-band light">
        <div className="v2-lg">
          <nav className="v2-lg-toc" aria-label="Contents">
            <strong>Contents</strong>
            <ol>{doc.sections.map((s) => (<li key={s.id}><a href={`#${s.id}`}>{s.h.replace(/^\d+\.\s*/, "")}</a></li>))}</ol>
          </nav>
          <article className="v2-lg-body">
            {doc.sections.map((s) => (
              <section key={s.id} id={s.id}>
                <h2>{s.h}</h2>
                <div dangerouslySetInnerHTML={{ __html: s.html }} />
              </section>
            ))}
          </article>
        </div>
      </div>
    </main>
  );
}
