/** @format */

export function SectionShell({
  id,
  eyebrow,
  title,
  subtitle,
  action,
  children,
}) {
  return (
    <section id={id} className='space-y-6'>
      {(title || eyebrow || action) && (
        <div className='flex flex-wrap items-end justify-between gap-4'>
          <div className='space-y-1'>
            {eyebrow && (
              <p className='text-xs font-semibold uppercase tracking-widest text-brand-secondary'>
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className='font-display text-2xl font-bold text-ink sm:text-3xl'>
                {title}
              </h2>
            )}
            {subtitle && (
              <p className='max-w-2xl text-sm text-ink-muted'>{subtitle}</p>
            )}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function ActionButton({
  variant = "primary",
  className = "",
  ...props
}) {
  const styles = {
    primary:
      "bg-brand-primary text-brand-primary-contrast hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]",
    secondary:
      "bg-brand-secondary text-brand-secondary-contrast hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]",
    outline:
      "border border-line bg-surface text-ink hover:border-brand-secondary",
  };

  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-(--radius-chip) px-4 py-2 text-sm font-semibold transition ${styles[variant]} ${className}`}
    />
  );
}

export function BrandChip({ name, tag, selected, onToggle }) {
  return (
    <button
      type='button'
      onClick={onToggle}
      aria-pressed={selected}
      className={`group flex items-center justify-between gap-2 rounded-(--radius-chip) border px-3 py-2 text-left text-xs transition ${
        selected ?
          "border-brand-secondary bg-brand-secondary text-brand-secondary-contrast font-semibold"
        : "border-line bg-surface-muted/70 text-ink hover:border-brand-secondary/70"
      }`}>
      <span className='truncate'>{name}</span>
      <span
        className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] ${
          selected ? "bg-black/15 text-current" : "bg-surface text-ink-muted"
        }`}>
        {selected ? "Added" : tag}
      </span>
    </button>
  );
}
