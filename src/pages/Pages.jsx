/** @format */

import { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { BrandLogoCarousel } from "../components/BrandLogoCarousel";
import HardwareCataloguesSection from "../components/HardwareCataloguesSection";
import {
  BRAND_CAROUSEL,
  FAMILIES,
  SHOWCASE_CARDS,
  STORE,
  TINTING_STEPS,
} from "../data/store";

const FALLBACK_BANNER = "/fallback-banner.png";

const TRUST_ITEMS = [
  { icon: "✓", title: "Genuine Products", sub: "From Trusted Brands" },
  { icon: "▦", title: "Wide Range", sub: "All Under One Roof" },
  {
    icon: "◆",
    title: "Competitive Prices",
    sub: "For Professionals & Home Users",
  },
  { icon: "◎", title: "Expert Guidance", sub: "For All Your Needs" },
  { icon: "✦", title: "Prime Location", sub: "In GTB Nagar, Delhi" },
];

export function HomePage() {
  const outlet = useOutletContext() || {};
  const selected = outlet.selected ?? [];
  const toggle = outlet.toggle ?? (() => {});
  const BrandCard = outlet.BrandCard ?? null;
  const whatsappHref =
    outlet.whatsappHref ??
    `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(`Hello ${STORE.name}`)}`;

  const bannerSrc = STORE.banner || FALLBACK_BANNER;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE.address)}`;

  return (
    <div style={{ display: "grid", gap: 28 }}>
      {/* HERO SECTION */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
          gap: 32,
          alignItems: "center",
          padding: "20px 0 8px",
        }}>
        <div style={{ display: "grid", gap: 16 }}>
          <div
            className='dt-fade-up'
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              color: "var(--accent-orange)",
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}>
            <span
              style={{
                width: 24,
                height: 2,
                background: "var(--accent-orange)",
                display: "inline-block",
              }}
            />
            Your Trusted Partner Since 1953
          </div>

          <h1
            className='dt-fade-up dt-delay-1'
            style={{
              margin: 0,
              fontSize: "clamp(34px, 4.6vw, 56px)",
              lineHeight: 1.05,
              fontWeight: 900,
              letterSpacing: "-0.02em",
            }}>
            <span style={{ color: "var(--primary)" }}>Dhingra</span>{" "}
            <span style={{ color: "var(--accent-orange)" }}>Traders</span>
          </h1>

          <h2
            className='dt-fade-up dt-delay-1'
            style={{
              margin: 0,
              fontSize: "clamp(19px, 2.2vw, 25px)",
              lineHeight: 1.3,
              fontWeight: 700,
              color: "var(--text)",
            }}>
            Paints, Hardware &amp; Sanitary Ware Solutions
          </h2>

          <p
            className='dt-fade-up dt-delay-2'
            style={{
              margin: 0,
              color: "var(--muted)",
              fontSize: 15,
              lineHeight: 1.6,
              maxWidth: 500,
            }}>
            Wide range of genuine products from leading brands for all your
            home, renovation, and construction needs.
          </p>

          <div
            className='dt-fade-up dt-delay-2'
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              paddingTop: 4,
            }}>
            <Link
              to='/brands'
              className='dt-btn-lift'
              style={{
                padding: "13px 24px",
                borderRadius: 10,
                background: "var(--accent-orange)",
                color: "#ffffff",
                fontWeight: 700,
                fontSize: 14,
              }}>
              Explore Our Brands →
            </Link>
            <a
              href={mapsUrl}
              target='_blank'
              rel='noreferrer'
              className='dt-btn-lift'
              style={{
                padding: "13px 24px",
                borderRadius: 10,
                border: "1px solid var(--primary)",
                color: "var(--primary)",
                background: "var(--surface)",
                fontWeight: 700,
                fontSize: 14,
              }}>
              ⌖ Visit Our Store
            </a>
          </div>

          <div
            className='dt-fade-up dt-delay-3'
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              flexWrap: "wrap",
              paddingTop: 4,
            }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 12px",
                borderRadius: 99,
                background: "rgba(22, 163, 74, 0.12)",
                fontSize: 12,
                fontWeight: 600,
              }}>
              <span className='dt-dot' />
              <span style={{ color: "var(--open-green)" }}>Open now</span>
              <span style={{ color: "var(--muted)", fontWeight: 500 }}>
                Closes 8:00 PM
              </span>
            </div>

            <span
              style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>
              Asian Paints · Dulux · Hettich · Dorset · Jaquar · Hindware
            </span>
          </div>
        </div>

        {/* Right column: Image with 2 floating badges */}
        <div
          className='dt-fade-up dt-delay-2'
          style={{ position: "relative", padding: "12px 14px" }}>
          <img
            src={bannerSrc}
            alt={STORE.name}
            onError={(e) => {
              if (e.currentTarget.src.endsWith(FALLBACK_BANNER)) return;
              e.currentTarget.src = FALLBACK_BANNER;
            }}
            style={{
              width: "100%",
              aspectRatio: "16 / 10",
              objectFit: "cover",
              borderRadius: 20,
              display: "block",
              boxShadow: "0 24px 50px rgba(15, 23, 42, 0.18)",
              border: "1px solid var(--border)",
            }}
          />

          <div
            className='dt-float'
            style={{
              position: "absolute",
              top: 28,
              left: 0,
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 14,
              padding: "10px 14px",
              boxShadow: "0 12px 30px rgba(15, 23, 42, 0.14)",
            }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: "var(--accent-orange)",
                color: "#fff",
                display: "grid",
                placeItems: "center",
                fontWeight: 800,
              }}>
              ✓
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800 }}>
                Genuine Brands
              </div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>
                Trusted names only
              </div>
            </div>
          </div>

          <div
            className='dt-float-delayed'
            style={{
              position: "absolute",
              bottom: 24,
              right: 0,
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 14,
              padding: "10px 14px",
              boxShadow: "0 12px 30px rgba(15, 23, 42, 0.14)",
            }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: "var(--primary)",
                color: "var(--primary-fg)",
                display: "grid",
                placeItems: "center",
                fontWeight: 800,
              }}>
              ▦
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800 }}>
                {FAMILIES.length} Families
              </div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>
                All under one roof
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-COLUMN TRUST STRIP */}
      <section
        className='dt-fade-up dt-delay-3'
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: 16,
          padding: 18,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
          gap: 14,
          boxShadow: "0 10px 26px rgba(15, 23, 42, 0.06)",
        }}>
        {TRUST_ITEMS.map((item) => (
          <div
            key={item.title}
            className='dt-trust-item'
            style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 38,
                height: 38,
                flexShrink: 0,
                borderRadius: "50%",
                background: "var(--surface-2)",
                color: "var(--primary)",
                display: "grid",
                placeItems: "center",
                fontWeight: 700,
              }}>
              {item.icon}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800 }}>{item.title}</div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>
                {item.sub}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* OUR PRODUCTS SHOWCASE */}
      <section style={{ display: "grid", gap: 16 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "end",
            flexWrap: "wrap",
            gap: 12,
          }}>
          <div>
            <div
              style={{
                color: "var(--accent-orange)",
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.08em",
              }}>
              — OUR PRODUCTS
            </div>
            <h2
              style={{
                margin: "4px 0 0",
                fontSize: "clamp(24px, 3vw, 34px)",
                fontWeight: 900,
              }}>
              Everything You Need,{" "}
              <span style={{ color: "var(--accent-orange)" }}>
                Under One Roof
              </span>
            </h2>
          </div>
          <Link
            to='/brands'
            style={{
              padding: "10px 16px",
              borderRadius: 999,
              border: "1px solid var(--border)",
              background: "var(--surface)",
              fontWeight: 700,
              fontSize: 13,
            }}>
            View All Brands →
          </Link>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 18,
          }}>
          {SHOWCASE_CARDS.map((card) => (
            <article
              key={card.id}
              className='dt-card-hover'
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 18,
                overflow: "hidden",
                display: "grid",
              }}>
              <div
                style={{
                  position: "relative",
                  overflow: "hidden",
                  height: 190,
                }}>
                <img
                  src={card.image}
                  alt={card.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    background: "rgba(15, 23, 42, 0.82)",
                    color: "#ffffff",
                    fontSize: 11,
                    fontWeight: 700,
                    padding: "4px 10px",
                    borderRadius: 999,
                  }}>
                  {card.countLabel}
                </span>
              </div>
              <div style={{ padding: 18, display: "grid", gap: 10 }}>
                <h3 style={{ margin: 0, fontSize: 19, fontWeight: 800 }}>
                  {card.title}
                </h3>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: 18,
                    color: "var(--muted)",
                    fontSize: 13,
                    display: "grid",
                    gap: 5,
                  }}>
                  {card.items.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    paddingTop: 4,
                  }}>
                  <Link
                    to={card.to}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      background: "var(--accent-orange)",
                      color: "#ffffff",
                      display: "grid",
                      placeItems: "center",
                      fontWeight: 800,
                    }}>
                    →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <BrandLogoCarousel brands={BRAND_CAROUSEL} />

      {/* COLOUR MIXING STUDIO */}
      <section
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: 20,
          padding: "clamp(20px, 3vw, 32px)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
          gap: 24,
          alignItems: "center",
        }}>
        <div style={{ display: "grid", gap: 14 }}>
          <div
            style={{
              color: "var(--accent-orange)",
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.08em",
            }}>
            — COLOUR MIXING STUDIO
          </div>
          <h2
            style={{
              margin: 0,
              fontSize: "clamp(24px, 3vw, 34px)",
              fontWeight: 900,
            }}>
            Any Shade You Love,{" "}
            <span style={{ color: "var(--accent-orange)" }}>
              Mixed In-Store
            </span>
          </h2>
          <p
            style={{
              margin: 0,
              color: "var(--muted)",
              fontSize: 14,
              lineHeight: 1.6,
            }}>
            Match interior and exterior shades accurately for touch-ups or
            full-room repaints.
          </p>
          <div style={{ display: "grid", gap: 10 }}>
            {TINTING_STEPS.map((item) => (
              <div
                key={item.step}
                style={{
                  display: "flex",
                  gap: 12,
                  alignItems: "center",
                  padding: 12,
                  borderRadius: 12,
                  border: "1px solid var(--border)",
                  background: "var(--surface-2)",
                }}>
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    background: "var(--accent-orange)",
                    color: "#ffffff",
                    display: "grid",
                    placeItems: "center",
                    fontWeight: 800,
                    flexShrink: 0,
                  }}>
                  {item.step}
                </span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 14 }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>
                    {item.text}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <img
          src='/paint-fan.jpg'
          alt='Paint swatch fan deck'
          className='dt-card-hover '
          style={{
            width: "90%",
            height: "70%",
            borderRadius: 16,
            display: "block",
            border: "1px solid var(--border)",
          }}
        />
      </section>

      {/* BRAND FAMILY CARDS BELOW */}
      {BrandCard && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 16,
          }}>
          {FAMILIES.map((family) => (
            <BrandCard
              key={family.id}
              family={family}
              selected={selected}
              onToggle={toggle}
            />
          ))}
        </div>
      )}

      {/* FLOATING CALL & WHATSAPP BUTTONS */}
      <div
        style={{
          position: "fixed",
          right: 20,
          bottom: 20,
          zIndex: 40,
          display: "grid",
          gap: 10,
        }}>
        <a
          href={`tel:${STORE.phones[0]}`}
          aria-label='Call store'
          className='dt-btn-lift'
          style={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: "var(--primary)",
            color: "var(--primary-fg)",
            display: "grid",
            placeItems: "center",
            fontSize: 18,
            boxShadow: "0 10px 24px rgba(15, 23, 42, 0.25)",
          }}>
          ☎
        </a>
        <a
          href={whatsappHref}
          target='_blank'
          rel='noreferrer'
          aria-label='WhatsApp quote'
          className='dt-btn-lift'
          style={{
            width: 52,
            height: 52,
            borderRadius: "50%",
            background: "#22c55e",
            color: "#ffffff",
            display: "grid",
            placeItems: "center",
            fontSize: 20,
            boxShadow: "0 10px 24px rgba(34, 197, 94, 0.4)",
          }}>
          💬
        </a>
      </div>
    </div>
  );
}

export function FamilyPage({ familyId }) {
  const { selected, toggle, BrandCard } = useOutletContext();
  const [q, setQ] = useState("");
  const family = FAMILIES.find((f) => f.id === familyId);
  if (!family) return null;

  const filtered = {
    ...family,
    brands: family.brands.filter((b) =>
      b.toLowerCase().includes(q.trim().toLowerCase()),
    ),
  };

  const isHardware = familyId === "hardware";

  return (
    <div
      className={isHardware ? "dt-flat-page" : undefined}
      style={isHardware ? undefined : { display: "grid", gap: 18 }}>
      <div
        className={isHardware ? "dt-flat-header dt-flat-enter" : undefined}
        style={isHardware ? undefined : { display: "grid", gap: 14 }}>
        {isHardware && (
          <div>
            <div className='dt-flat-meta'>Dhingra Traders · GTB Nagar</div>
            <h1 className='dt-flat-title'>{family.title}</h1>
          </div>
        )}
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={`Search ${family.title} & catalogues...`}
          className={isHardware ? "dt-flat-input" : undefined}
          style={
            isHardware ? undefined : (
              {
                padding: "8px 12px",
                borderRadius: 8,
                border: "1px solid var(--border)",
                background: "var(--surface)",
                color: "var(--text)",
                maxWidth: 320,
              }
            )
          }
        />
      </div>

      <BrandCard family={filtered} selected={selected} onToggle={toggle} />

      {isHardware && <HardwareCataloguesSection query={q} />}
    </div>
  );
}
export function BrandsPage() {
  const { selected, toggle, BrandCard } = useOutletContext();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: 16,
      }}>
      {FAMILIES.map((family) => (
        <BrandCard
          key={family.id}
          family={family}
          selected={selected}
          onToggle={toggle}
        />
      ))}
    </div>
  );
}

export function ContactPage() {
  const { whatsappHref } = useOutletContext();
  return (
    <section
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        padding: 24,
        display: "grid",
        gap: 12,
      }}>
      <h1 style={{ margin: 0 }}>{STORE.name}</h1>
      <p style={{ margin: 0 }}>{STORE.address}</p>
      <p style={{ margin: 0, color: "var(--muted)" }}>
        {STORE.hours} · {STORE.badge}
      </p>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {STORE.phones.map((phone) => (
          <a
            key={phone}
            href={`tel:${phone}`}
            style={{
              padding: "9px 14px",
              borderRadius: 8,
              background: "var(--primary)",
              color: "var(--primary-fg)",
              fontSize: 13,
              fontWeight: 600,
            }}>
            Call {phone}
          </a>
        ))}
        <a
          href={whatsappHref}
          target='_blank'
          rel='noreferrer'
          style={{
            padding: "9px 14px",
            borderRadius: 8,
            background: "var(--secondary)",
            color: "var(--secondary-fg)",
            fontSize: 13,
            fontWeight: 600,
          }}>
          WhatsApp Quote
        </a>
      </div>
    </section>
  );
}
