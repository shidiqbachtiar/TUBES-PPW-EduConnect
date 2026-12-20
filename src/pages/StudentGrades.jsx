import PageHeading from "../components/PageHeading";
import RemoteStatus from "../components/RemoteStatus";
import { useData } from "../services/useData";
import { formatDate, submissionStatus } from "../services/format";

export default function StudentGrades() {
  const resource = useData("/submissions");
  const graded = resource.data?.submissions.filter((item) => item.grade !== null);
  return (
    <>
      <PageHeading eyebrow="RUANG MURID" title="Nilai Saya"
        description="Nilai yang diberikan Guru setelah tugas diperiksa." />
      <RemoteStatus resource={resource} />
      {graded && <section className="panel">
        <h2>Rekap nilai</h2>
        <div className="table-wrap">
          <table className="workspace-table grades-table">
            <thead><tr><th>Tugas</th><th>Status</th><th>Nilai</th><th>Tanggal pengumpulan</th></tr></thead>
            <tbody>{graded.map((item) => <tr key={item.id}>
              <td>{item.task.title}</td><td>{submissionStatus(item)}</td>
              <td><strong>{item.grade}</strong></td><td>{formatDate(item.submittedAt)}</td>
            </tr>)}</tbody>
          </table>
        </div>
        {!graded.length && <p className="muted">Belum ada nilai. Nilai muncul setelah Guru memeriksa tugas.</p>}
      </section>}
    </>
  );
}
