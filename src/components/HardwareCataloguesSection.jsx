/** @format */

import { useState } from "react";
import { Link } from "react-router-dom";
import { CATALOGUES, assetOrFallback } from "../data/catalogues";

export default function HardwareCataloguesSection() {
  const [selectedSlug, setSelectedSlug] = useState(CATALOGUES[0]?.slug ?? "");
  const active =
    CATALOGUES.find((c) => c.slug === selectedSlug) ?? CATALOGUES[0];

  if (!active) return null;

  return (
    <section className='dt-glass-wrap' style={{ display: "grid", gap: "20px" }}>
      <div className='dt-glass-head'>
        <h2 className='dt-glass-heading'>
          Vendor <span>Catalogues</span>
        </h2>
        <p className='dt-glass-sub'>
          Open a catalogue folder for its showcase carousel and cards, or
          preview its PDF right here.
        </p>
      </div>

      {/* Folder cards -> /catalogues/:slug */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
          gap: "14px",
        }}>
        {CATALOGUES.map((cat) => {
          const isSelected = cat.slug === active.slug;
          return (
            <article
              key={cat.slug}
              style={{
                background: "var(--glass-panel-bg)",
                border:
                  isSelected ?
                    "1px solid var(--accent-orange)"
                  : "1px solid var(--glass-panel-border)",
                borderRadius: "16px",
                overflow: "hidden",
                display: "grid",
              }}>
              <img
                src={assetOrFallback(cat.coverImage)}
                alt={cat.title}
                style={{
                  width: "100%",
                  height: "130px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div style={{ padding: "12px", display: "grid", gap: "8px" }}>
                <strong>{cat.title}</strong>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <button
                    type='button'
                    onClick={() => setSelectedSlug(cat.slug)}
                    className='dt-glass-btn'
                    style={{
                      width: "auto",
                      height: "32px",
                      padding: "0 12px",
                      borderRadius: "999px",
                      fontSize: "12px",
                    }}>
                    Preview PDF
                  </button>
                  <Link
                    to={`/catalogues/${cat.slug}`}
                    className='dt-glass-btn dt-glass-btn--next'
                    style={{
                      width: "auto",
                      height: "32px",
                      padding: "0 12px",
                      borderRadius: "999px",
                      fontSize: "12px",
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                    }}>
                    Open Page →
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Inline PDF preview for the selected folder */}
      {active.pdfUrl ?
        <div style={{ display: "grid", gap: "10px" }}>
          <iframe
            key={active.slug}
            src={`${active.pdfUrl}#view=FitH`}
            title={`${active.title} PDF`}
            style={{
              width: "100%",
              height: "min(65vh, 560px)",
              borderRadius: "14px",
              border: "1px solid var(--glass-panel-border)",
              background: "#fff",
            }}
          />
          <div className='dt-glass-nav'>
            <a
              href={active.pdfUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='dt-glass-btn'
              style={{
                width: "auto",
                padding: "0 16px",
                borderRadius: "999px",
                textDecoration: "none",
                fontSize: "13px",
              }}>
              Open Full PDF in New Tab
            </a>
          </div>
        </div>
      : <p className='dt-glass-sub' style={{ margin: 0 }}>
          No PDF attached to <strong>{active.title}</strong> yet.
        </p>
      }
    </section>
  );
}
