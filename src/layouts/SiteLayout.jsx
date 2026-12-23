/** @format */

import { useEffect, useMemo, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Sidebar } from "../components/Sidebar";
import { getPageTitle } from "../config/navigation";
import { STORE_INFO } from "../data/storeData";

export function SiteLayout() {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState(
    () => localStorage.getItem("dt-theme") || "light",
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("dt-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.title = getPageTitle(pathname);
  }, [pathname]);

  const toggleItem = (key) =>
    setSelected((prev) =>
      prev.includes(key) ? prev.filter((x) => x !== key) : [...prev, key],
    );

  const whatsappHref = useMemo(() => {
    const items =
      selected.length ?
        selected.map((x) => `- ${x}`).join("\n")
      : "- General enquiry";
    return `https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(
      `Hello ${STORE_INFO.name}, quote request:\n${items}`,
    )}`;
  }, [selected]);

  return (
    <div className='min-h-screen'>
      <Navbar
        theme={theme}
        onToggleTheme={() =>
          setTheme((t) => (t === "light" ? "dark" : "light"))
        }
        quoteCount={selected.length}
        onOpenSidebar={() => setSidebarOpen((v) => !v)}
        whatsappHref={whatsappHref}
      />

      <div className='mx-auto flex max-w-7xl gap-6 px-4 py-6'>
        <Sidebar
          selected={selected}
          onClearSelected={() => setSelected([])}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className='min-w-0 flex-1 space-y-6'>
          <Outlet
            context={{ selected, onToggleItem: toggleItem, whatsappHref }}
          />
        </main>
      </div>
    </div>
  );
}
