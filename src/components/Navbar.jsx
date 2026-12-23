/** @format */

import { Link, NavLink } from "react-router-dom";
import { NAV_ITEMS } from "../config/navigation";
import { STORE_INFO } from "../data/storeData";

export function Navbar({
  theme,
  onToggleTheme,
  quoteCount,
  onOpenSidebar,
  whatsappHref,
}) {
  return (
    <header
      style={{
        background: "color-mix(in srgb, var(--surface) 72%, transparent)",
        borderColor: "color-mix(in srgb, var(--border) 65%, transparent)",
        backdropFilter: "blur(16px) saturate(160%)",
        WebkitBackdropFilter: "blur(16px) saturate(160%)",
        boxShadow: "0 8px 30px rgba(15, 23, 42, 0.08)",
      }}
      className='sticky top-0 z-30 border-b transition-colors duration-300'>
      <div className='mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3'>
        <div className='flex items-center gap-2.5'>
          <button
            type='button'
            onClick={onOpenSidebar}
            aria-label='Open navigation menu'
            style={{
              background: "color-mix(in srgb, var(--surface) 60%, transparent)",
              borderColor: "var(--border)",
              borderRadius: "calc(var(--radius) - 4px)",
            }}
            className='flex items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold transition hover:opacity-85 lg:hidden'>
            <span aria-hidden='true'>☰</span>
            <span>Menu</span>
          </button>

          <Link to='/' className='flex items-center gap-2.5'>
            <img
              src={STORE_INFO.logo}
              alt={STORE_INFO.name}
              style={{ borderColor: "var(--border)" }}
              className='h-9 w-auto rounded border bg-white/80 p-0.5'
            />
            <div className='leading-tight'>
              <div className='text-sm font-bold sm:text-base'>
                {STORE_INFO.name}
              </div>
              <div
                style={{ color: "var(--muted)" }}
                className='hidden text-[11px] sm:block'>
                {STORE_INFO.legacy}
              </div>
            </div>
          </Link>
        </div>

        <nav
          aria-label='Primary'
          style={{
            background: "color-mix(in srgb, var(--surface) 45%, transparent)",
            borderColor: "color-mix(in srgb, var(--border) 55%, transparent)",
          }}
          className='hidden items-center gap-1 rounded-full border p-1 md:flex'>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              style={({ isActive }) => ({
                background: isActive ? "var(--primary)" : "transparent",
                color: isActive ? "var(--primary-text)" : "var(--text)",
              })}
              className='rounded-full px-3.5 py-1.5 text-xs font-medium transition hover:opacity-90'>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className='flex items-center gap-2'>
          <button
            type='button'
            onClick={onToggleTheme}
            style={{
              background: "color-mix(in srgb, var(--surface) 60%, transparent)",
              borderColor: "var(--border)",
              borderRadius: "calc(var(--radius) - 4px)",
            }}
            className='border px-2.5 py-1.5 text-xs font-medium transition hover:opacity-85'>
            {theme === "light" ? "Dark" : "Light"}
          </button>
          <a
            href={whatsappHref}
            target='_blank'
            rel='noreferrer'
            style={{
              background: "var(--secondary)",
              color: "var(--secondary-text)",
              borderRadius: "calc(var(--radius) - 4px)",
            }}
            className='px-3 py-1.5 text-xs font-semibold shadow-sm transition hover:opacity-90'>
            Quote ({quoteCount})
          </a>
        </div>
      </div>
    </header>
  );
}
