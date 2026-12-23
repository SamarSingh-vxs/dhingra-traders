/** @format */

import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { NAV_LINKS, pageTitle, SIDEBAR_GROUPS } from "../config/nav";
import { STORE } from "../data/store";
import { BrandCard } from "../components/BrandCard";
import { HomeSections } from "../components/HomeSections";

const navTransition =
  "background-color 200ms ease, color 200ms ease, border-color 200ms ease, transform 200ms ease, box-shadow 200ms ease";

export function Layout() {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState(
    () => localStorage.getItem("dt_theme") || "light",
  );
  const [selected, setSelected] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("dt_theme", theme);
  }, [theme]);

  useEffect(() => {
    document.title = pageTitle(pathname, STORE.name);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const toggle = (key) =>
    setSelected((prev) =>
      prev.includes(key) ? prev.filter((x) => x !== key) : [...prev, key],
    );

  const whatsappHref = useMemo(() => {
    const body =
      selected.length > 0 ?
        selected.map((x) => `- ${x}`).join("\n")
      : "- General enquiry";
    return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(
      `Hello ${STORE.name}, quote request:\n${body}`,
    )}`;
  }, [selected]);

  return (
    <>
      <header className='dt-header'>
        <div className='dt-header-inner'>
          <Link to='/' onClick={() => setMenuOpen(false)} className='dt-brand'>
            <img src={STORE.logo} alt={STORE.name} className='dt-brand-logo' />
            <span className='dt-brand-copy'>
              <span className='dt-brand-name'>{STORE.name}</span>
              <span className='dt-brand-legacy'>{STORE.legacy}</span>
            </span>
          </Link>

          <nav aria-label='Primary navigation' className='dt-nav-desktop'>
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `dt-nav-link ${isActive ? "is-active" : ""}`
                }>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className='dt-header-actions'>
            <button
              type='button'
              onClick={() =>
                setTheme((t) => (t === "light" ? "dark" : "light"))
              }
              className='dt-theme-btn'
              style={{ transition: navTransition }}>
              {theme === "light" ? "Dark" : "Light"}
            </button>

            <a
              href={whatsappHref}
              target='_blank'
              rel='noreferrer'
              className='dt-quote-btn'
              style={{ transition: navTransition }}>
              Quote ({selected.length})
            </a>

            <button
              type='button'
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
              className='dt-hamburger-btn'
              style={{ transition: navTransition }}>
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className='dt-drawer-backdrop'
          onClick={() => setMenuOpen(false)}
          aria-hidden='true'
        />
      )}

      <div
        className='dt-main-wrap'
        style={{
          gridTemplateColumns: menuOpen ? "minmax(210px, 240px) 1fr" : "1fr",
        }}>
        {menuOpen && (
          <aside className='dt-sidebar-drawer'>
            {SIDEBAR_GROUPS.map((group) => (
              <div key={group.title} className='dt-sidebar-group'>
                <div className='dt-sidebar-title'>{group.title}</div>
                {group.links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `dt-sidebar-link ${isActive ? "is-active" : ""}`
                    }>
                    {link.label}
                  </NavLink>
                ))}
              </div>
            ))}

            <button
              type='button'
              onClick={() =>
                setTheme((t) => (t === "light" ? "dark" : "light"))
              }
              className='dt-sidebar-theme-btn'>
              Switch to {theme === "light" ? "Dark" : "Light"} Mode
            </button>

            {selected.length > 0 && (
              <button
                type='button'
                onClick={() => setSelected([])}
                className='dt-sidebar-clear-btn'>
                Clear Quote ({selected.length})
              </button>
            )}
          </aside>
        )}

        <main key={pathname} className='dt-main-content'>
          <Outlet context={{ selected, toggle, whatsappHref, BrandCard }} />
        </main>
      </div>

      <HomeSections />
    </>
  );
}
