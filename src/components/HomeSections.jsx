/** @format */

import { useState } from "react";
import { Link } from "react-router-dom";
import { FAMILIES, STORE } from "../data/store";
import { ScrollReveal } from "./ScrollReveal";
import "./HomeSections.css";

const ABOUT_PILLARS = [
  { title: "Quality Products", sub: "Trusted brands" },
  { title: "Wide Range", sub: "Under one roof" },
  { title: "Fair Prices", sub: "For all customers" },
  { title: "Expert Guidance", sub: "Ready to help" },
];

const ORDER_STEPS = [
  {
    num: "01",
    icon: "⌕",
    title: "Browse Products",
    text: `Explore ${FAMILIES.length} families and genuine stock from leading brands, online or in store.`,
  },
  {
    num: "02",
    icon: "✉",
    title: "Send an Enquiry",
    text: "Pick your brands and send your material list on WhatsApp for quick pricing and availability.",
  },
  {
    num: "03",
    icon: "⌂",
    title: "Visit & Collect",
    text: "Pick up directly from our store or coordinate local dispatch for your site.",
  },
];

// Put your 4 image files in the public/ folder with these exact names,
// OR paste full https://... image URLs inside the src quotes below.
const STORE_GALLERY = [
  {
    src: "/store-facade.jpg",
    tag: "STOREFRONT",
    title: "Dhingra Traders — GTB Nagar",
    caption: "Main showroom facade",
  },
  {
    src: "/store-paints.jpg",
    tag: "PAINTS",
    title: "Interior & Exterior Paints Wall",
    caption: "Emulsions, primers & wood finishes",
  },
  {
    src: "/store-hardware.jpg",
    tag: "HARDWARE",
    title: "Architectural Hardware & Locks",
    caption: "Hinges, channels, handles & tools",
  },
  {
    src: "/store-bath.jpg",
    tag: "BATH & SANITARY",
    title: "Faucets, Fittings & Plumbing",
    caption: "CP fittings, valves & CPVC lines",
  },
];

const FAQ_ITEMS = [
  {
    q: "Where is your store located?",
    a: STORE.address,
    linkLabel: "Get directions →",
    isMap: true,
  },
  {
    q: "What are your shop timings?",
    a: STORE.hours || "Open daily until 8:00 PM. Call ahead for holiday hours.",
  },
  {
    q: "Can I check price and stock on WhatsApp?",
    a: "Yes. Share your brand names, shade codes, or hardware list on WhatsApp for live availability and quotes.",
  },
  {
    q: "Do you take bulk and contractor orders?",
    a: "Yes. We supply builders, interior designers, and contractors with consolidated site estimates.",
  },
  {
    q: "Are your products genuine?",
    a: "Every tin, fitting, and hardware pack is sourced through authorized distribution channels.",
  },
  {
    q: "Do you deliver?",
    a: "Local delivery and site dispatch can be arranged depending on order size and area.",
  },
];

export function HomeSections({ whatsappHref, mapsUrl }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const [brokenGallery, setBrokenGallery] = useState({});

  const primaryPhone = STORE.phones?.[0] ?? "";
  const bulkHref =
    whatsappHref ||
    `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(
      `Hello ${STORE.name}, I would like a bulk / contractor quote.`,
    )}`;
  const directionsUrl =
    mapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE.address)}`;

  const stats = [
    {
      icon: "★",
      value: `${STORE.brandsCount || "25+"}`,
      label: "Brands Stocked",
    },
    { icon: "▦", value: `${STORE.productsCount || "500+"}`, label: "Products" },
    { icon: "◈", value: `${FAMILIES.length}`, label: "Product Categories" },
    {
      icon: "⌖",
      value: STORE.area || "GTB Nagar",
      label: `Serving ${STORE.city || "Delhi"}`,
    },
  ];

  return (
    <div className='dt-sections'>
      {/* 1. ABOUT + STATS BAND */}
      <ScrollReveal
        as='section'
        className='dt-band dt-band--surface'
        direction='up'
        aria-labelledby='dt-about-title'>
        <div className='dt-about-grid'>
          <div className='dt-about-copy'>
            <div className='dt-eyebrow'>— ABOUT</div>
            <h2 id='dt-about-title' className='dt-h2'>
              About <span>{STORE.name}</span>
            </h2>
            <p className='dt-lead'>
              {STORE.name} supplies paints, architectural hardware, tools,
              plumbing, and bath solutions for homes, contractors, and
              commercial projects.
            </p>
            <p className='dt-lead'>
              With decades of counter guidance and genuine stock, we help you
              match finishes, fittings, and budgets without guesswork.
            </p>

            <div className='dt-pillars'>
              {ABOUT_PILLARS.map((p) => (
                <div key={p.title} className='dt-pillar-card'>
                  <span className='dt-check' aria-hidden='true'>
                    ✓
                  </span>
                  <div className='dt-pillar-title'>{p.title}</div>
                  <div className='dt-pillar-sub'>{p.sub}</div>
                </div>
              ))}
            </div>
          </div>

          <div className='dt-about-media'>
            <img
              src={STORE.aboutImage || STORE.banner || "/color-fan.png"}
              alt={`${STORE.name} showroom consultation`}
              loading='lazy'
              decoding='async'
              onError={(e) => {
                if (e.currentTarget.src.endsWith("/color-fan.png")) return;
                e.currentTarget.src = "/color-fan.png";
              }}
            />
          </div>
        </div>

        <div className='dt-stats-strip'>
          {stats.map((s) => (
            <div key={s.label} className='dt-stat-card'>
              <span className='dt-stat-icon' aria-hidden='true'>
                {s.icon}
              </span>
              <div>
                <div className='dt-stat-val'>{s.value}</div>
                <div className='dt-stat-lbl'>{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>

      {/* 2. HOW IT WORKS + BULK QUOTE CTA */}
      <ScrollReveal
        as='section'
        className='dt-band dt-band--surface'
        direction='up'
        delay={60}
        aria-labelledby='dt-order-title'>
        <div className='dt-eyebrow'>— HOW IT WORKS</div>
        <h2 id='dt-order-title' className='dt-h2'>
          Ordering Is <span>Simple</span>
        </h2>
        <p className='dt-sub'>
          From a single tin of paint to a full site material list.
        </p>

        <div className='dt-order-grid'>
          {ORDER_STEPS.map((step) => (
            <article key={step.num} className='dt-step-card'>
              <div className='dt-step-top'>
                <span className='dt-step-icon' aria-hidden='true'>
                  {step.icon}
                </span>
                <span className='dt-step-num'>{step.num}</span>
              </div>
              <h3 className='dt-h3'>{step.title}</h3>
              <p className='dt-muted'>{step.text}</p>
            </article>
          ))}

          <aside className='dt-bulk-card'>
            <div className='dt-bulk-kicker'>
              FOR CONTRACTORS &amp; BUSINESSES
            </div>
            <h3 className='dt-bulk-title'>Bulk or Site Orders?</h3>
            <p className='dt-bulk-text'>
              Share your material list and get a competitive quote with guidance
              on compatible systems.
            </p>
            <a
              href={bulkHref}
              target='_blank'
              rel='noreferrer'
              className='dt-btn dt-btn--orange'>
              Get a Bulk Quote →
            </a>
          </aside>
        </div>
      </ScrollReveal>

      {/* 3. VISIT OUR STORE GALLERY */}
      <ScrollReveal
        as='section'
        className='dt-band dt-band--surface'
        direction='scale'
        aria-labelledby='dt-gallery-title'>
        <div className='dt-eyebrow'>— OUR STORE</div>
        <h2 id='dt-gallery-title' className='dt-h2'>
          Visit Our <span>Store</span>
        </h2>
        <p className='dt-sub'>
          Explore our aisles in {STORE.area || "GTB Nagar"},{" "}
          {STORE.city || "Delhi"}. Tap a photo to view it larger.
        </p>

        <div className='dt-gallery-grid'>
          {STORE_GALLERY.map((item) => (
            <button
              key={item.title}
              type='button'
              className='dt-gallery-card'
              onClick={() => setLightbox(item)}>
              {brokenGallery[item.title] ?
                <div className='dt-gallery-placeholder' aria-hidden='true'>
                  <span>Photo coming soon</span>
                </div>
              : <img
                  src={item.src}
                  alt={item.title}
                  loading='lazy'
                  decoding='async'
                  onError={() =>
                    setBrokenGallery((prev) => ({
                      ...prev,
                      [item.title]: true,
                    }))
                  }
                />
              }
              <span className='dt-gallery-badge'>{item.tag}</span>
              <span className='dt-gallery-caption'>{item.title}</span>
            </button>
          ))}
        </div>
      </ScrollReveal>

      {/* 4. FAQ ACCORDION */}
      <ScrollReveal
        as='section'
        className='dt-band dt-band--surface'
        direction='up'
        aria-labelledby='dt-faq-title'>
        <div className='dt-faq-grid'>
          <div className='dt-faq-left'>
            <div className='dt-eyebrow'>— FAQ</div>
            <h2 id='dt-faq-title' className='dt-h2 dt-h2--stack'>
              Frequently Asked <span>Questions</span>
            </h2>
            <p className='dt-sub'>
              Can&apos;t find your answer? Message us on WhatsApp and we&apos;ll
              reply quickly.
            </p>
            <a
              href={bulkHref}
              target='_blank'
              rel='noreferrer'
              className='dt-btn dt-btn--orange'>
              Ask on WhatsApp →
            </a>
          </div>

          <div className='dt-faq-list'>
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`dt-faq-item ${isOpen ? "is-open" : ""}`}>
                  <button
                    type='button'
                    className='dt-faq-trigger'
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}>
                    <span>{item.q}</span>
                    <span className='dt-faq-toggle' aria-hidden='true'>
                      {isOpen ? "×" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className='dt-faq-panel'>
                      <p>{item.a}</p>
                      {item.isMap && (
                        <a
                          href={directionsUrl}
                          target='_blank'
                          rel='noreferrer'
                          className='dt-inline-link'>
                          {item.linkLabel}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </ScrollReveal>

      {/* 5. VISIT US TODAY + MAP */}
      <ScrollReveal
        as='section'
        className='dt-band dt-band--surface'
        direction='up'
        aria-labelledby='dt-visit-title'>
        <div className='dt-visit-grid'>
          <div className='dt-visit-info'>
            <div className='dt-eyebrow'>— CONTACT US</div>
            <h2 id='dt-visit-title' className='dt-h2'>
              Visit Us <span>Today</span>
            </h2>
            <p className='dt-sub'>
              Get in touch with us for product enquiries, bulk orders or any
              other information.
            </p>

            <div className='dt-contact-rows'>
              <div className='dt-contact-row'>
                <span className='dt-contact-icon' aria-hidden='true'>
                  ☎
                </span>
                <div className='dt-phones'>
                  {(STORE.phones || []).map((phone) => (
                    <a key={phone} href={`tel:${phone}`}>
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              {STORE.email && (
                <div className='dt-contact-row'>
                  <span className='dt-contact-icon' aria-hidden='true'>
                    ✉
                  </span>
                  <a href={`mailto:${STORE.email}`}>{STORE.email}</a>
                </div>
              )}

              <div className='dt-contact-row'>
                <span className='dt-contact-icon' aria-hidden='true'>
                  ⌖
                </span>
                <span>{STORE.address}</span>
              </div>

              <div className='dt-contact-row dt-contact-row--hours'>
                <span className='dt-contact-icon' aria-hidden='true'>
                  ◷
                </span>
                <div className='dt-hours-box'>
                  <div className='dt-hours-status'>
                    <span className='dt-dot' />
                    <span>Open until 8:00 PM</span>
                  </div>
                  <div className='dt-hours-line'>
                    <span>Mon – Sat</span>
                    <strong>{STORE.timing || "9:30 AM – 8:00 PM"}</strong>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={directionsUrl}
              target='_blank'
              rel='noreferrer'
              className='dt-btn dt-btn--orange'>
              Get Directions →
            </a>
          </div>

          <div className='dt-map-card'>
            <iframe
              title={`${STORE.name} location map`}
              loading='lazy'
              referrerPolicy='no-referrer-when-downgrade'
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                STORE.address,
              )}&output=embed`}
            />
            <div className='dt-map-overlay'>
              <div className='dt-map-name'>{STORE.name}</div>
              <div className='dt-map-addr'>{STORE.address}</div>
              <a
                href={directionsUrl}
                target='_blank'
                rel='noreferrer'
                className='dt-inline-link'>
                View on Google Maps →
              </a>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* 6. FOOTER */}
      <footer className='dt-footer'>
        <div className='dt-footer-grid'>
          <div className='dt-footer-brand'>
            <div className='dt-footer-logo'>
              <span>{STORE.name}</span>
            </div>
            <p>
              Your one-stop destination for genuine paints, hardware, tools, and
              bath fittings.
            </p>
          </div>

          <div>
            <h3 className='dt-footer-heading'>Quick Links</h3>
            <ul className='dt-footer-links'>
              <li>
                <Link to='/'>Home</Link>
              </li>
              <li>
                <Link to='/brands'>Brands</Link>
              </li>
              <li>
                <Link to='/contact'>Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className='dt-footer-heading'>Our Products</h3>
            <ul className='dt-footer-links'>
              {FAMILIES.map((f) => (
                <li key={f.id}>
                  <Link to={`/family/${f.id}`}>{f.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className='dt-footer-heading'>Contact Info</h3>
            <ul className='dt-footer-links'>
              {primaryPhone && (
                <li>
                  <a href={`tel:${primaryPhone}`}>{primaryPhone}</a>
                </li>
              )}
              {STORE.email && (
                <li>
                  <a href={`mailto:${STORE.email}`}>{STORE.email}</a>
                </li>
              )}
              <li className='dt-footer-addr'>{STORE.address}</li>
            </ul>
          </div>
        </div>

        <div className='dt-footer-bottom'>
          <span>
            © {new Date().getFullYear()} {STORE.name}. All rights reserved.
          </span>
          <div className='dt-footer-legal'>
            <Link to='/contact'>Contact</Link>
            <a href={bulkHref} target='_blank' rel='noreferrer'>
              WhatsApp
            </a>
          </div>
        </div>
      </footer>

      {/* LIGHTBOX */}
      {lightbox && (
        <div
          className='dt-lightbox'
          role='dialog'
          aria-modal='true'
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}>
          <div className='dt-lightbox-box' onClick={(e) => e.stopPropagation()}>
            <button
              type='button'
              className='dt-lightbox-close'
              aria-label='Close preview'
              onClick={() => setLightbox(null)}>
              ×
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.title}
              onError={(e) => {
                if (e.currentTarget.src.endsWith("/color-fan.png")) return;
                e.currentTarget.src = "/color-fan.png";
              }}
            />
            <div className='dt-lightbox-meta'>
              <strong>{lightbox.title}</strong>
              <span>{lightbox.caption}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
