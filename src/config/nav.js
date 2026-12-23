/** @format */

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Paints", to: "/paints" },
  { label: "Hardware", to: "/hardware" },
  { label: "Sanitary Ware", to: "/sanitary" },
  { label: "All Brands", to: "/brands" },
  { label: "Contact", to: "/contact" },
];

export const SIDEBAR_GROUPS = [
  {
    title: "Pages",
    links: [
      { label: "Overview", to: "/" },
      { label: "All Brands", to: "/brands" },
      { label: "Contact & Map", to: "/contact" },
    ],
  },
  {
    title: "Families",
    links: [
      { label: "Paints", to: "/paints" },
      { label: "Hardware", to: "/hardware" },
      { label: "Sanitary Ware", to: "/sanitary" },
    ],
  },
];

export function pageTitle(pathname, brand = "Dhingra Traders") {
  const found = NAV_LINKS.find((n) => n.to === pathname);
  return found ? `${found.label} | ${brand}` : brand;
}
