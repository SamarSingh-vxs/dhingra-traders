/** @format */

// src/data/catalogues.js

const FALLBACK_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <rect width="600" height="400" fill="#1118279c"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
        fill="#1106d9" font-family="system-ui, sans-serif" font-size="22" font-weight="700">
        Asset Pending
      </text>
    </svg>`,
  );

export const assetOrFallback = (src) => src || FALLBACK_IMG;

// Short helper so each item is just 1 line
const makeItem = (slug, file, name, codes, price, pdfPage = 1) => ({
  name,
  codes,
  price,
  image: file ? `/catalogues/${slug}/${file}` : "",
  pdfPage,
});

export const CATALOGUES = [
  {
    slug: "dlii",
    title: "DLII Bath Accessories",
    category: "Hardware & Bath",
    tagline:
      "All products including brackets are manufactured in Grade 304 Stainless Steel.",
    coverImage: "/catalogues/dlii/cover.webp",
    pdfUrl: "/catalogues/dlii/catalogue.pdf",
    items: [
      makeItem(
        "dlii",
        "01-towel-rack.webp",
        'Towel Rack (24")',
        "OV-001 · SQ-001 · TP-001",
        "From ₹2,184",
        2,
      ),
      makeItem(
        "dlii",
        "cover.webp",
        "Robe Hook",
        "OV-003 · SQ-003 · TP-003",
        "From ₹409",
        3,
      ),
    ],
  },

  // --- Copy this block for every new brand ---
  {
    slug: "channel",
    title: "channel Furniture Fittings",
    category: "Hardware",
    tagline: "Hinges, drawer channels, and modular kitchen fittings.",
    coverImage: "/catalogues/channel/cover.webp",
    pdfUrl: "/catalogues/channel/catalogue.pdf",
    items: [
      makeItem(
        "channel",
        "01-hinges.webp",
        "Concealed Hinges",
        "Sensys Series",
        "On Request",
        1,
      ),
      makeItem(
        "channel",
        "02-channels.webp",
        "Telescopic Channels",
        "Quadro Series",
        "On Request",
        4,
      ),
    ],
  },
];

export const getCatalogueBySlug = (slug) =>
  CATALOGUES.find((entry) => entry.slug === slug);