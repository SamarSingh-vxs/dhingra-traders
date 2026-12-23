/** @format */

import { useEffect, useRef, useState } from "react";
import "./BrandLogoCarousel.css";

function getBrandImage(brand) {
  return brand?.logo || brand?.image || brand?.src || "";
}

export function BrandLogoCarousel({ brands = [], intervalMs = 3200 }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dir, setDir] = useState(1);
  const [brokenIds, setBrokenIds] = useState(() => ({}));
  const touchStartX = useRef(null);

  const total = brands.length;

  useEffect(() => {
    if (paused || total <= 1) return;
    const id = setInterval(() => {
      setDir(1);
      setActive((i) => (i + 1) % total);
    }, intervalMs);
    return () => clearInterval(id);
  }, [paused, total, intervalMs]);

  if (!total) return null;

  const safeActive = active % total;
  const prevIdx = (safeActive - 1 + total) % total;
  const nextIdx = (safeActive + 1) % total;
  const current = brands[safeActive];

  const goPrev = () => {
    setDir(-1);
    setActive((i) => ((i % total) - 1 + total) % total);
  };

  const goNext = () => {
    setDir(1);
    setActive((i) => ((i % total) + 1) % total);
  };

  const markBroken = (key) => {
    setBrokenIds((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  const hasMedia = (brand, index) => {
    const key = brand.id ?? brand.name ?? index;
    return Boolean(getBrandImage(brand)) && !brokenIds[key];
  };

  const renderTileContent = (brand, index, isCenter = false) => {
    const key = brand.id ?? brand.name ?? index;
    const imgSrc = getBrandImage(brand);
    const showImage = Boolean(imgSrc) && !brokenIds[key];

    if (showImage) {
      return (
        <div className="dt-glass-tile-inner dt-glass-tile-inner--media">
          <img
            className={`dt-glass-img ${
              brand.fit === "contain" ? "dt-glass-img--contain" : ""
            }`}
            src={imgSrc}
            alt={brand.name}
            loading={isCenter ? "eager" : "lazy"}
            decoding="async"
            onError={() => markBroken(key)}
          />
          <div className="dt-glass-name dt-glass-name--overlay">
            {brand.name}
          </div>
        </div>
      );
    }

    return (
      <div className="dt-glass-tile-inner">
        <svg className="dt-glass-mark" viewBox="0 0 56 56" aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="48"
            height="48"
            rx="14"
            fill={brand.accent || "var(--accent-orange)"}
          />
          <text
            x="28"
            y="34"
            textAnchor="middle"
            fill="var(--band-dark-ink)"
            fontSize="18"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            {brand.mark}
          </text>
        </svg>
        <div className="dt-glass-name">{brand.name}</div>
      </div>
    );
  };

  return (
    <section
      className="dt-glass-wrap dt-glass-wrap--xl"
      aria-label="Trusted brands carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current == null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(delta) > 40) {
          if (delta > 0) goPrev();
          else goNext();
        }
        touchStartX.current = null;
      }}
    >
      <div className="dt-glass-head">
        <h2 className="dt-glass-heading">
          Trusted Brands, <span>Genuine Products</span>
        </h2>
        <p className="dt-glass-sub">
          Authorized stockist lines across paints, hardware, and bath fittings.
        </p>
      </div>

      <div className="dt-glass-stage">
        {total > 1 && (
          <button
            type="button"
            className="dt-glass-panel dt-glass-panel--side dt-glass-panel--left"
            data-has-media={hasMedia(brands[prevIdx], prevIdx)}
            aria-label={`Previous brand: ${brands[prevIdx].name}`}
            onClick={goPrev}
            style={{
              "--brand-accent": brands[prevIdx].accent || "var(--accent-orange)",
            }}
          >
            {renderTileContent(brands[prevIdx], prevIdx, false)}
          </button>
        )}

        <div
          key={`${safeActive}-${current.name}`}
          className="dt-glass-panel dt-glass-panel--center dt-glass-reveal"
          data-has-media={hasMedia(current, safeActive)}
          style={{
            "--dir": dir,
            "--brand-accent": current.accent || "var(--accent-orange)",
          }}
        >
          {renderTileContent(current, safeActive, true)}
        </div>

        {total > 1 && (
          <button
            type="button"
            className="dt-glass-panel dt-glass-panel--side dt-glass-panel--right"
            data-has-media={hasMedia(brands[nextIdx], nextIdx)}
            aria-label={`Next brand: ${brands[nextIdx].name}`}
            onClick={goNext}
            style={{
              "--brand-accent": brands[nextIdx].accent || "var(--accent-orange)",
            }}
          >
            {renderTileContent(brands[nextIdx], nextIdx, false)}
          </button>
        )}
      </div>

      <div className="dt-glass-caption" aria-live="polite">
        <div key={`title-${safeActive}`} className="dt-glass-title">
          {current.name}
        </div>
        <div className="dt-glass-meta">
          {current.family} · {safeActive + 1} / {total}
        </div>
      </div>

      <div className="dt-glass-nav">
        <button
          type="button"
          className="dt-glass-btn"
          aria-label="Previous brand"
          onClick={goPrev}
        >
          ←
        </button>
        <button
          type="button"
          className="dt-glass-btn dt-glass-btn--next"
          aria-label="Next brand"
          onClick={goNext}
        >
          →
        </button>
      </div>
    </section>
  );
}