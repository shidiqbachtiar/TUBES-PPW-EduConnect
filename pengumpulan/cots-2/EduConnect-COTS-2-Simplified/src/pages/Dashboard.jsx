import { Link } from "react-router-dom";
import PageHeading from "../components/PageHeading";
import NewsCard from "../components/NewsCard";
import RemoteStatus from "../components/RemoteStatus";
import RoleWorkspace from "./RoleWorkspace";
import { useData } from "../services/useData";

export default function Dashboard({ adminName }) {
  const resource = useData("/news", "/tasks", "/users");
  const { data } = resource;
  return (
    <>
      <PageHeading eyebrow="RINGKASAN" title={"Halo, " + adminName + "!"}
        description="Pantau ringkasan konten dan data akademik sekolah." />
      <RemoteStatus resource={resource} />
      {data && <>
        <RoleWorkspace stats={[
          ["Berita sekolah", data.news.length, "Berita terpublikasi"],
          ["Pengguna", data.users.length, "Guru dan Murid"],
          ["Tugas aktif", data.tasks.length, "Seluruh kelas"],
        ]} />
        <section className="section-block">
          <div className="section-title"><h2>Berita terbaru</h2><Link to="/news">Kelola berita →</Link></div>
          <div className="news-grid">
            {data.news.slice(0, 2).map((item) => <NewsCard key={item.id} item={item} />)}
          </div>
          {!data.news.length && <p className="muted">Belum ada berita sekolah.</p>}
        </section>
      </>}
      <section className="quick-links">
        <h2>Akses cepat</h2>
        <Link to="/users">Kelola pengguna <span>→</span></Link>
        <Link to="/tasks">Kelola tugas <span>→</span></Link>
        <Link to="/news">Kelola berita <span>→</span></Link>
      </section>
    </>
  );
}
