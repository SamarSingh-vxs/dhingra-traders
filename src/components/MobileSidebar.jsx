/** @format */

import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { NAV_ITEMS } from "../config/navigation";
import { STORE_INFO } from "../data/storeData";

export function MobileSidebar({
  open,
  onClose,
  theme,
  onToggleTheme,
  quoteCount,
  whatsappHref,
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className='fixed inset-0 z-50 lg:hidden'
      role='dialog'
      aria-modal='true'>
      <button
        type='button'
        aria-label='Close navigation menu'
        onClick={onClose}
        className='fixed inset-0 w-full bg-slate-950/45 backdrop-blur-xs'
      />

      <aside
        style={{
          background: "color-mix(in srgb, var(--surface) 88%, transparent)",
          borderColor: "var(--border)",
          backdropFilter: "blur(20px) saturate(160%)",
          WebkitBackdropFilter: "blur(20px) saturate(160%)",
        }}
        className='relative z-10 flex h-full w-80 max-w-[86vw] flex-col justify-between border-r p-5 shadow-2xl'>
        <div className='space-y-6 overflow-y-auto pr-1'>
          <div className='flex items-center justify-between gap-3'>
            <Link
              to='/'
              onClick={onClose}
              className='flex items-center gap-2.5'>
              <img
                src={STORE_INFO.logo}
                alt={STORE_INFO.name}
                className='h-9 w-auto rounded bg-white/80 p-0.5'
              />
              <div className='leading-tight'>
                <div className='text-sm font-bold'>{STORE_INFO.name}</div>
                <div style={{ color: "var(--muted)" }} className='text-[11px]'>
                  {STORE_INFO.legacy}
                </div>
              </div>
            </Link>

            <button
              type='button'
              onClick={onClose}
              aria-label='Close sidebar'
              style={{ borderColor: "var(--border)" }}
              className='rounded-lg border px-2.5 py-1 text-xs font-semibold'>
              ✕
            </button>
          </div>

          <nav aria-label='Mobile navigation' className='space-y-1.5'>
            <div
              style={{ color: "var(--muted)" }}
              className='px-3 text-[11px] font-semibold tracking-wider uppercase'>
              Navigation
            </div>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={onClose}
                style={({ isActive }) => ({
                  background:
                    isActive ? "var(--primary)" : (
                      "color-mix(in srgb, var(--surface) 55%, transparent)"
                    ),
                  color: isActive ? "var(--primary-text)" : "var(--text)",
                  borderColor: isActive ? "transparent" : "var(--border)",
                })}
                className='flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition'>
                <span>{item.label}</span>
                <span aria-hidden='true' className='text-xs opacity-75'>
                  →
                </span>
              </NavLink>
            ))}
          </nav>

          <div
            style={{
              background: "color-mix(in srgb, var(--surface) 55%, transparent)",
              borderColor: "var(--border)",
            }}
            className='space-y-1.5 rounded-2xl border p-3.5 text-xs'>
            <div className='font-semibold'>GTB Nagar Showroom</div>
            <div style={{ color: "var(--muted)" }}>{STORE_INFO.address}</div>
            <div style={{ color: "var(--muted)" }}>{STORE_INFO.hours}</div>
          </div>
        </div>

        <div
          className='mt-4 grid grid-cols-2 gap-2 border-t pt-4'
          style={{ borderColor: "var(--border)" }}>
          <button
            type='button'
            onClick={onToggleTheme}
            style={{ borderColor: "var(--border)" }}
            className='rounded-xl border px-3 py-2 text-xs font-semibold'>
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>
          <a
            href={whatsappHref}
            target='_blank'
            rel='noreferrer'
            style={{
              background: "var(--secondary)",
              color: "var(--secondary-text)",
            }}
            className='rounded-xl px-3 py-2 text-center text-xs font-semibold'>
            Quote ({quoteCount})
          </a>
        </div>
      </aside>
    </div>
  );
}
