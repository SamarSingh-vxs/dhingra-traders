/** @format */

import { Link } from "react-router-dom";
import { CATALOGUES, assetOrFallback } from "../data/catalogues";

export default function Hardware() {
  return (
    <main className='dt-page' style={{ display: "grid", gap: "24px" }}>
      <section className='dt-glass-wrap'>
        <div className='dt-glass-head'>
          <h1 className='dt-glass-heading'>
            Hardware &amp; <span>Catalogues</span>
          </h1>
          <p className='dt-glass-sub'>
            Choose a catalogue folder to preview highlights, cards, and the full
            PDF.
          </p>
        </div>
      </section>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "18px",
        }}>
        {CATALOGUES.map((cat) => (
          <Link
            key={cat.slug}
            to={`/catalogues/${cat.slug}`}
            style={{
              textDecoration: "none",
              color: "inherit",
              background: "var(--glass-panel-bg)",
              border: "1px solid var(--glass-panel-border)",
              borderRadius: "20px",
              overflow: "hidden",
              display: "grid",
            }}>
            <img
              src={assetOrFallback(cat.coverImage)}
              alt={cat.title}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                display: "block",
              }}
            />
            <div style={{ padding: "16px", display: "grid", gap: "6px" }}>
              <span style={{ fontSize: "12px", opacity: 0.75 }}>
                {cat.category}
              </span>
              <strong style={{ fontSize: "18px" }}>{cat.title}</strong>
              <span style={{ fontSize: "13px", opacity: 0.85 }}>
                {cat.items.length} highlighted items →
              </span>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
