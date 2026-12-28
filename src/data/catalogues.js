/** @format */

const FALLBACK_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f2342"/>
          <stop offset="100%" stop-color="#1e3a5f"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#g)"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
        fill="#f5b942" font-family="system-ui, sans-serif" font-size="24" font-weight="700">
        Asset Pending
      </text>
    </svg>`,
  );

export const assetOrFallback = (src) => src || FALLBACK_IMG;

// src/data/catalogues.js
export const CATALOGUES = [
  {
    slug: "dlii",
    title: "DLII Bath Accessories",
    category: "Hardware & Bath",
    tagline: "All products including brackets are manufactured in Grade 304 Stainless Steel.",
    coverImage: "/catalogues/dlii/cover.webp",
    pdfUrl: "/catalogues/dlii/catalogue.pdf",
    items: [
      {
        name: 'Towel Rack (24")',
        codes: "OV-001 · SQ-001 · TP-001",
        price: "From ₹2,184",
        image: "/catalogues/dlii/01-towel-rack.webp",
        pdfPage: 2,
      },
      {
        name: "Robe Hook",
        codes: "OV-003 · SQ-003 · TP-003",
        price: "From ₹409",
        image: "/catalogues/dlii/cover.webp", // temporary until 02-robe-hook.webp is added
        pdfPage: 3,
      },
    ],
  },
];

export const getCatalogueBySlug = (slug) =>
  CATALOGUES.find((entry) => entry.slug === slug);
