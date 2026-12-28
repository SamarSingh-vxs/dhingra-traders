/** @format */

import { useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { assetOrFallback, getCatalogueBySlug } from "../data/catalogues";

export default function CatalogueDetail() {
  const { slug } = useParams();
  const catalogue = getCatalogueBySlug(slug);

  const [slideIndex, setSlideIndex] = useState(0);
  const [pdfPage, setPdfPage] = useState(1);
  const pdfRef = useRef(null);

  if (!catalogue) {
    return (
      <main
        className='dt-page'
        style={{ padding: "48px 16px", textAlign: "center" }}>
        <h1>Catalogue not found</h1>
        <Link to='/hardware'>Back to Hardware</Link>
      </main>
    );
  }

  const items = catalogue.items;
  const total = items.length;
  const activeItem = items[slideIndex] ?? items[0];

  const prevSlide = () => setSlideIndex((i) => (i - 1 + total) % total);
  const nextSlide = () => setSlideIndex((i) => (i + 1) % total);

  const jumpToPdf = (page = 1) => {
    setPdfPage(page);
    pdfRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className='dt-page' style={{ display: "grid", gap: "28px" }}>
      {/* Section 1: Carousel */}
      <section className='dt-glass-wrap dt-glass-wrap--xl'>
        <div className='dt-glass-head'>
          <h1 className='dt-glass-heading'>
            {catalogue.title} <span>Showcase</span>
          </h1>
          <p className='dt-glass-sub'>{catalogue.tagline}</p>
        </div>

        <div className='dt-glass-stage'>
          <div
            className='dt-glass-panel dt-glass-panel--center'
            data-has-media='true'>
            <img
              src={assetOrFallback(activeItem.image)}
              alt={activeItem.name}
              className='dt-glass-img'
            />
            <span className='dt-glass-name dt-glass-name--overlay'>
              {activeItem.name}
            </span>
          </div>
        </div>

        <div className='dt-glass-caption'>
          <strong className='dt-glass-title'>{activeItem.name}</strong>
          <span className='dt-glass-meta'>
            {activeItem.codes} · {slideIndex + 1} / {total}
          </span>
        </div>

        <div className='dt-glass-nav'>
          <button
            type='button'
            className='dt-glass-btn'
            onClick={prevSlide}
            aria-label='Previous'>
            ←
          </button>
          <button
            type='button'
            className='dt-glass-btn dt-glass-btn--next'
            onClick={nextSlide}
            aria-label='Next'>
            →
          </button>
        </div>
      </section>

      {/* Section 2: Cards Grid */}
      <section style={{ display: "grid", gap: "14px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "10px",
          }}>
          <h2 style={{ margin: 0 }}>Catalogue Cards</h2>
          <button
            type='button'
            onClick={() => jumpToPdf(1)}
            className='dt-glass-btn'
            style={{
              width: "auto",
              padding: "0 16px",
              borderRadius: "999px",
              fontSize: "13px",
            }}>
            Open Full PDF Section ↓
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "16px",
          }}>
          {items.map((item, idx) => (
            <article
              key={`${item.name}-${idx}`}
              style={{
                background: "var(--glass-panel-bg)",
                border: "1px solid var(--glass-panel-border)",
                borderRadius: "18px",
                overflow: "hidden",
                display: "grid",
              }}>
              <img
                src={assetOrFallback(item.image)}
                alt={item.name}
                style={{
                  width: "100%",
                  height: "165px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div style={{ padding: "14px", display: "grid", gap: "6px" }}>
                <strong>{item.name}</strong>
                <span style={{ fontSize: "12px", opacity: 0.75 }}>
                  {item.codes}
                </span>
                <span
                  style={{ fontWeight: 700, color: "var(--accent-orange)" }}>
                  {item.price}
                </span>
                <button
                  type='button'
                  onClick={() => jumpToPdf(item.pdfPage)}
                  style={{
                    marginTop: "6px",
                    padding: "8px 12px",
                    borderRadius: "10px",
                    border: "1px solid var(--glass-panel-border)",
                    background: "transparent",
                    color: "inherit",
                    cursor: "pointer",
                  }}>
                  Jump to PDF Page {item.pdfPage}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 3: Full PDF Explorer */}
      <section ref={pdfRef} className='dt-glass-wrap'>
        <div className='dt-glass-head'>
          <h2 className='dt-glass-heading'>
            Explore Full <span>PDF</span>
          </h2>
          <p className='dt-glass-sub'>
            Viewing page {pdfPage} of {catalogue.title}.
          </p>
        </div>

        {catalogue.pdfUrl ?
          <>
            <iframe
              key={`${catalogue.slug}-${pdfPage}`}
              src={`${catalogue.pdfUrl}#page=${pdfPage}&view=FitH`}
              title={`${catalogue.title} PDF`}
              style={{
                width: "100%",
                height: "min(72vh, 660px)",
                borderRadius: "16px",
                border: "1px solid var(--glass-panel-border)",
                background: "#fff",
              }}
            />
            <div className='dt-glass-nav'>
              <a
                href={catalogue.pdfUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='dt-glass-btn'
                style={{
                  width: "auto",
                  padding: "0 18px",
                  borderRadius: "999px",
                  textDecoration: "none",
                  fontSize: "14px",
                }}>
                Open PDF in New Tab
              </a>
            </div>
          </>
        : <p className='dt-glass-sub'>
            PDF not attached yet for this folder. Add a file path in{" "}
            <code>src/data/catalogues.js</code> when ready.
          </p>
        }
      </section>
    </main>
  );
}
