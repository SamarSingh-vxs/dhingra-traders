/** @format */

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CATALOGUES, assetOrFallback } from "../data/catalogues";

export default function HardwareCataloguesSection({ query = "" }) {
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATALOGUES;
    return CATALOGUES.filter((cat) =>
      [cat.title, cat.category, cat.tagline]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(q)),
    );
  }, [query]);

  const [selectedSlug, setSelectedSlug] = useState(CATALOGUES[0]?.slug ?? "");
  const active =
    filtered.find((c) => c.slug === selectedSlug) ?? filtered[0] ?? null;

  if (!filtered.length) {
    return (
      <section className='dt-flat-viewer dt-flat-enter' style={{ padding: 20 }}>
        <p className='dt-flat-sub' style={{ margin: 0 }}>
          No vendor catalogues match &ldquo;{query}&rdquo;.
        </p>
      </section>
    );
  }

  return (
    <section className='dt-flat-page' aria-label='Vendor Catalogues'>
      <div className='dt-flat-header dt-flat-enter'>
        <div>
          <div className='dt-flat-meta'>Vendor Sheets &amp; Folders</div>
          <h2 className='dt-flat-title'>Catalogue Directory</h2>
          <p className='dt-flat-sub'>
            Select a folder to preview its PDF inline, or open its full page for
            the highlight carousel and SKU cards.
          </p>
        </div>
        <div className='dt-flat-meta'>{filtered.length} Catalogues</div>
      </div>

      <div className='dt-flat-grid'>
        {filtered.map((cat, idx) => {
          const isActive = active && cat.slug === active.slug;
          return (
            <article
              key={cat.slug}
              className='dt-flat-card dt-flat-enter'
              data-active={isActive ? "true" : "false"}
              style={{ "--stagger": `${Math.min(idx * 55, 330)}ms` }}>
              <div className='dt-flat-media'>
                <img
                  src={assetOrFallback(cat.coverImage)}
                  alt={cat.title}
                  loading='lazy'
                />
              </div>

              <div className='dt-flat-body'>
                <span className='dt-flat-meta'>
                  {cat.category || "Hardware"} · {cat.items?.length ?? 0} Items
                </span>
                <h3 className='dt-flat-card-title'>{cat.title}</h3>
                {cat.tagline && (
                  <p
                    className='dt-flat-sub'
                    style={{ margin: 0, fontSize: 14 }}>
                    {cat.tagline}
                  </p>
                )}
              </div>

              <div className='dt-flat-actions'>
                <button
                  type='button'
                  className='dt-flat-btn'
                  onClick={() => setSelectedSlug(cat.slug)}>
                  {isActive ? "Previewing" : "Preview PDF"}
                </button>
                <Link
                  to={`/catalogues/${cat.slug}`}
                  className='dt-flat-btn dt-flat-btn--primary'>
                  Open Page →
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {active && (
        <div
          className='dt-flat-viewer dt-flat-enter'
          style={{ "--stagger": "120ms" }}>
          <div className='dt-flat-viewer-bar'>
            <div>
              <div className='dt-flat-meta'>Active PDF Preview</div>
              <strong>{active.title}</strong>
            </div>
            {active.pdfUrl && (
              <a
                href={active.pdfUrl}
                target='_blank'
                rel='noreferrer'
                className='dt-flat-btn'
                style={{
                  border: "1px solid var(--flat-line)",
                  padding: "8px 14px",
                }}>
                Open Full PDF ↗
              </a>
            )}
          </div>

          {active.pdfUrl ?
            <iframe
              key={active.slug}
              src={`${active.pdfUrl}#view=FitH`}
              title={`${active.title} PDF`}
              className='dt-flat-frame'
            />
          : <p className='dt-flat-sub' style={{ padding: 18, margin: 0 }}>
              PDF not attached for this folder yet.
            </p>
          }
        </div>
      )}
    </section>
  );
}
