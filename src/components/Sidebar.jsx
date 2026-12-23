/** @format */

import { NavLink } from "react-router-dom";
import { SIDEBAR_SECTIONS } from "../config/navigation";
import { CATALOG_FAMILIES, STORE_INFO } from "../data/storeData";

export function Sidebar({ selected, onClearSelected, open, onClose }) {
  const familyCounts = Object.fromEntries(
    CATALOG_FAMILIES.map((f) => [f.id, f.brands.length]),
  );

  const content = (
    <aside
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
        borderRadius: "var(--radius)",
      }}
      className='flex h-fit w-64 flex-col gap-5 border p-4'>
      {SIDEBAR_SECTIONS.map((section) => (
        <div key={section.heading} className='space-y-1.5'>
          <div
            style={{ color: "var(--muted)" }}
            className='px-2 text-[11px] font-semibold uppercase tracking-wider'>
            {section.heading}
          </div>
          {section.items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={onClose}
              style={({ isActive }) => ({
                background: isActive ? "var(--surface-alt)" : "transparent",
                color: isActive ? "var(--primary)" : "var(--text)",
                borderRadius: "calc(var(--radius) - 4px)",
              })}
              className='flex items-center justify-between px-2.5 py-2 text-xs font-medium'>
              <span>{item.label}</span>
              <span style={{ color: "var(--muted)" }}>
                {item.badge ??
                  (item.familyId ?
                    `${familyCounts[item.familyId]} brands`
                  : "")}
              </span>
            </NavLink>
          ))}
        </div>
      ))}

      <div
        style={{
          background: "var(--surface-alt)",
          borderRadius: "calc(var(--radius) - 4px)",
        }}
        className='space-y-2 p-3 text-xs'>
        <div className='flex items-center justify-between font-semibold'>
          <span>Selected Quote ({selected.length})</span>
          {selected.length > 0 && (
            <button
              type='button'
              onClick={onClearSelected}
              className='underline'>
              Clear
            </button>
          )}
        </div>
        <p style={{ color: "var(--muted)" }} className='line-clamp-3'>
          {selected.length ?
            selected.join(", ")
          : "Tap any brand chip to build a quote."}
        </p>
      </div>

      <div
        style={{ color: "var(--muted)" }}
        className='space-y-1 border-t pt-3 text-[11px]'>
        <div className='font-semibold' style={{ color: "var(--text)" }}>
          {STORE_INFO.badge}
        </div>
        <div>{STORE_INFO.hours}</div>
      </div>
    </aside>
  );

  return (
    <>
      <div className='hidden lg:block'>{content}</div>
      {open && (
        <div
          className='fixed inset-0 z-40 flex bg-black/50 lg:hidden'
          onClick={onClose}>
          <div
            className='h-full overflow-y-auto p-3'
            onClick={(e) => e.stopPropagation()}>
            {content}
          </div>
        </div>
      )}
    </>
  );
}
