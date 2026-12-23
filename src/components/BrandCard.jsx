/** @format */

export function BrandCard({ family, selected, onToggle }) {
  return (
    <section
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        padding: 18,
      }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
        <h2 style={{ margin: 0, fontSize: 18 }}>{family.title}</h2>
        <span style={{ color: "var(--muted)", fontSize: 12 }}>
          {family.brands.length} brands
        </span>
      </div>
      <p style={{ color: "var(--muted)", fontSize: 13, margin: "6px 0 14px" }}>
        {family.description}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {family.brands.map((brand) => {
          const key = `${family.title}: ${brand}`;
          const active = selected.includes(key);
          return (
            <button
              key={key}
              type='button'
              onClick={() => onToggle(key)}
              style={{
                cursor: "pointer",
                padding: "6px 10px",
                fontSize: 12,
                borderRadius: 8,
                border: `1px solid ${active ? "var(--secondary)" : "var(--border)"}`,
                background: active ? "var(--secondary)" : "var(--surface-2)",
                color: active ? "var(--secondary-fg)" : "var(--text)",
                fontWeight: active ? 600 : 400,
              }}>
              {brand} {active ? "✓" : "+"}
            </button>
          );
        })}
      </div>
    </section>
  );
}
