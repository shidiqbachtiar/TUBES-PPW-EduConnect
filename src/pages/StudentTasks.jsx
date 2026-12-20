import PageHeading from "../components/PageHeading";
import RemoteStatus from "../components/RemoteStatus";
import RoleWorkspace from "./RoleWorkspace";
import { useData } from "../services/useData";
import { formatDate, submissionStatus } from "../services/format";

export default function StudentTasks({ user }) {
  const resource = useData("/tasks", "/submissions");
  const { data, save, saving } = resource;
  const submitted = new Map(data?.submissions.map((item) => [item.taskId, item]));
  return (
    <>
      <PageHeading eyebrow="RUANG MURID" title="Tugas Saya"
        description={"Tugas pembelajaran untuk " + (user.className || "kelas kamu") + ". Status pengumpulan dapat dilihat Guru."} />
      <RemoteStatus resource={resource} />
      {data && <>
        <RoleWorkspace stats={[
          ["Tugas tersedia", data.tasks.length, "Kelas kamu dan semua kelas"],
          ["Sudah dikumpulkan", data.submissions.length, "Pengumpulan pribadi"],
          ["Sudah dinilai", data.submissions.filter((item) => item.grade !== null).length, "Nilai pribadi"],
        ]} />
        <section className="panel">
          <h2>Daftar tugas ({data.tasks.length})</h2>
          <div className="table-wrap">
            <table className="workspace-table">
              <thead><tr><th>Tugas</th><th>Mata pelajaran</th><th>Tenggat</th><th>Status</th><th>Nilai</th><th>Aksi</th></tr></thead>
              <tbody>
                {data.tasks.map((task) => {
                  const item = submitted.get(task.id);
                  return <tr key={task.id}>
                    <td><strong>{task.title}</strong>
                      {task.description && <details><summary>Petunjuk tugas</summary><p className="task-description">{task.description}</p></details>}
                    </td>
                    <td>{task.subject}</td><td>{formatDate(task.dueDate)}</td>
                    <td><span className="role-badge">{submissionStatus(item)}</span></td>
                    <td>{item?.grade ?? "—"}</td>
                    <td>{item ? "Terkirim" : <button className="small-button" disabled={saving}
                      aria-label={"Kumpulkan " + task.title}
                      onClick={() => save("/submissions", "POST", { taskId: task.id }, "Tugas berhasil dikumpulkan.")}>Kumpulkan</button>}</td>
                  </tr>;
                })}
              </tbody>
            </table>
          </div>
          {!data.tasks.length && <p className="muted">Belum ada tugas untuk kelas kamu.</p>}
        </section>
      </>}
    </>
  );
}
