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
              <p className='text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400'>
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className='text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl'>
                {title}
              </h2>
            )}
            {subtitle && (
              <p className='max-w-2xl text-sm text-slate-600 dark:text-slate-400'>
                {subtitle}
              </p>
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
      "bg-slate-900 text-white hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950",
    secondary: "bg-amber-500 text-slate-950 hover:bg-amber-400",
    outline:
      "border border-slate-300 bg-white text-slate-900 hover:border-amber-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white",
  };

  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${styles[variant]} ${className}`}
    />
  );
}

export function BrandChip({ name, tag, selected, onToggle }) {
  return (
    <button
      type='button'
      onClick={onToggle}
      aria-pressed={selected}
      className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition ${
        selected ?
          "border-amber-500 bg-amber-500 font-semibold text-slate-950"
        : "border-slate-200 bg-slate-50 text-slate-900 hover:border-amber-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      }`}>
      <span className='truncate'>{name}</span>
      <span className='shrink-0 rounded bg-white/80 px-1.5 py-0.5 text-[10px] text-slate-700 dark:bg-slate-900 dark:text-slate-300'>
        {selected ? "Added" : tag}
      </span>
    </button>
  );
}
