import PageHeading from "../components/PageHeading";
import RemoteStatus from "../components/RemoteStatus";
import NewsCard from "../components/NewsCard";
import TasksWorkspace from "../components/TasksWorkspace";
import RoleWorkspace from "./RoleWorkspace";
import { useData } from "../services/useData";

export default function TeacherTasks({ userId }) {
  const resource = useData("/tasks", "/classes", "/submissions", "/news");
  const { data } = resource;
  return (
    <>
      <PageHeading eyebrow="RUANG GURU" title="Tugas & Materi"
        description="Tinjau tugas dari Admin dan tambahkan tugas pembelajaran untuk kelas yang ditangani." />
      <RemoteStatus resource={resource} />
      {data && <>
        <RoleWorkspace stats={[
          ["Total tugas", data.tasks.length, "Tugas yang dapat diakses"],
          ["Perlu dinilai", data.submissions.filter((item) => item.grade === null).length, "Pengumpulan kelas"],
          ["Berita sekolah", data.news.length, "Dari Admin"],
        ]} />
        <TasksWorkspace resource={resource} teacherId={userId} />
        <section className="section-block">
          <h2>Berita sekolah terbaru</h2>
          <div className="news-grid">{data.news.slice(0, 3).map((item) => <NewsCard key={item.id} item={item} />)}</div>
          {!data.news.length && <p className="muted">Belum ada berita sekolah.</p>}
        </section>
      </>}
    </>
  );
}
