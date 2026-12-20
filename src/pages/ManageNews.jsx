import { useState } from "react";
import PageHeading from "../components/PageHeading";
import RemoteStatus from "../components/RemoteStatus";
import { useData } from "../services/useData";
import { formatDate } from "../services/format";

const emptyNews = { title: "", category: "Prestasi", summary: "" };

export default function ManageNews() {
  const resource = useData("/news");
  const { data, saving, save } = resource;
  const [form, setForm] = useState(emptyNews);
  const [editing, setEditing] = useState(null);
  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm({ ...form, [name]: event.target.value }),
  });
  function clear() {
    setEditing(null);
    setForm(emptyNews);
  }
  async function submit(event) {
    event.preventDefault();
    if (await save(editing ? "/news/" + editing : "/news", editing ? "PATCH" : "POST", form, "Berita disimpan.")) clear();
  }
  function edit({ id, title, category, summary }) {
    setEditing(id);
    setForm({ title, category, summary });
  }
  async function remove({ id, title }) {
    if (!window.confirm(`Hapus berita ?${title}??`)) return;
    const ok = await save("/news/" + id, "DELETE", undefined, "Berita dihapus.");
    if (ok && editing === id) clear();
  }

  return (
    <>
      <PageHeading eyebrow="KONTEN SEKOLAH" title="Manajemen Berita"
        description="Berita yang dibuat Admin tampil pada halaman berita Murid dan Guru." />
      <RemoteStatus resource={resource} />
      {data && <div className="two-columns">
        <section className="panel">
          <h2>{editing ? "Ubah berita" : "Tambah berita"}</h2>
          <form onSubmit={submit}>
            <label htmlFor="title">Judul berita</label>
            <input id="title" {...field("title")} required maxLength={160} />
            <label htmlFor="category">Kategori</label>
            <select id="category" {...field("category")}>
              <option>Prestasi</option><option>Lomba</option><option>Event</option><option>Pengumuman</option>
            </select>
            <label htmlFor="summary">Isi berita</label>
            <textarea id="summary" rows={5} {...field("summary")} required maxLength={4000} />
            <button className="primary-button" disabled={saving}>{editing ? "Simpan berita" : "Publikasikan"}</button>
            {editing && <button type="button" className="small-button" onClick={clear}>Batal</button>}
          </form>
        </section>
        <section className="panel">
          <h2>Berita terpublikasi ({data.news.length})</h2>
          <div className="news-grid">
            {data.news.map((item) => (
              <article className="news-card" key={item.id}>
                <div className="news-card-content">
                  <span className="category-label">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p className="muted">{formatDate(item.createdAt)}</p>
                  <p>{item.summary}</p>
                  <div className="row-actions">
                    <button className="small-button" onClick={() => edit(item)}>Ubah berita</button>
                    <button className="small-button danger-button" disabled={saving} onClick={() => remove(item)}>Hapus berita</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {!data.news.length && <p className="muted">Belum ada berita terpublikasi.</p>}
        </section>
      </div>}
    </>
  );
}
