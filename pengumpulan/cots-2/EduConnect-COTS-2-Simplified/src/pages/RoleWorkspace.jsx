export default function RoleWorkspace({ stats }) {
  return (
    <section className="stats-grid" aria-label="Ringkasan akademik">
      {stats.map(([label, value, note]) => (
        <article className="stat-card" key={label}>
          <p className="muted">{label}</p>
          <strong>{value}</strong>
          {note && <span className="stat-note">{note}</span>}
        </article>
      ))}
    </section>
  );
}
