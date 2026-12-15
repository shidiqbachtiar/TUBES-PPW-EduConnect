import PageHeading from "../components/PageHeading";
import RemoteStatus from "../components/RemoteStatus";
import NewsCard from "../components/NewsCard";
import { useData } from "../services/useData";

export default function StudentNews() {
  const resource = useData("/news");
  return (
    <>
      <PageHeading eyebrow="RUANG MURID" title="Berita Sekolah"
        description="Informasi prestasi, kegiatan, lomba, dan pengumuman terbaru dari Admin." />
      <RemoteStatus resource={resource} />
      {resource.data && <>
        <div className="news-grid">{resource.data.news.map((item) => <NewsCard key={item.id} item={item} />)}</div>
        {!resource.data.news.length && <p className="muted">Belum ada berita sekolah.</p>}
      </>}
    </>
  );
}
