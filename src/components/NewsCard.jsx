import { formatDate } from "../services/format";

export default function NewsCard({ item }) {
  return (
    <article className="news-card">
      <div className="news-visual" aria-hidden="true">{item.category.slice(0, 1)}</div>
      <div className="news-body">
        <span className="category-label">{item.category}</span>
        <p className="muted small-text">{formatDate(item.createdAt)}</p>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
      </div>
    </article>
  );
}
