/** @format */

import { BrandChip } from "./ui";

export function FamilySectionCard({ family, selectedKeys, onToggleBrand }) {
  return (
    <article className='flex flex-col justify-between rounded-(--radius-card) border border-line bg-surface p-5 shadow-sm'>
      <div>
        <div className='flex items-center justify-between gap-2 border-b border-line pb-3'>
          <div>
            <h3
              className='font-display text-xl font-bold'
              style={{ color: `var(${family.accentVar})` }}>
              {family.title}
            </h3>
            <p className='mt-1 text-xs leading-relaxed text-ink-muted'>
              {family.subtitle}
            </p>
          </div>
          <span className='rounded-full bg-surface-muted px-2.5 py-1 text-[11px] font-medium text-ink-muted'>
            {family.brands.length} brands
          </span>
        </div>

        <div className='mt-4 grid grid-cols-2 gap-2'>
          {family.brands.map((brand) => {
            const key = `${family.title}: ${brand.name}`;
            return (
              <BrandChip
                key={key}
                name={brand.name}
                tag={brand.tag}
                selected={selectedKeys.includes(key)}
                onToggle={() => onToggleBrand(key)}
              />
            );
          })}
        </div>
      </div>
    </article>
  );
}
