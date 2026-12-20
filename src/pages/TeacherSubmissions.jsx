import { useState } from "react";
import PageHeading from "../components/PageHeading";
import RemoteStatus from "../components/RemoteStatus";
import { useData } from "../services/useData";
import { submissionStatus } from "../services/format";

export default function TeacherSubmissions() {
  const resource = useData("/submissions");
  const { data, saving, save } = resource;
  const [grades, setGrades] = useState({});
  async function submit(event, id, grade) {
    event.preventDefault();
    if (await save("/submissions/" + id + "/grade", "PATCH", { grade: Number(grade) }, "Nilai disimpan.")) {
      setGrades((current) => {
        const next = { ...current };
        delete next[id];
        return next;
      });
    }
  }
  return (
    <>
      <PageHeading eyebrow="RUANG GURU" title="Pengumpulan & Penilaian"
        description="Periksa pengumpulan kelas dan simpan nilai agar dapat dilihat Murid." />
      <RemoteStatus resource={resource} />
      {data && <section className="panel">
        <h2>Daftar pengumpulan</h2>
        <div className="table-wrap">
          <table className="workspace-table">
            <thead><tr><th>Nama murid</th><th>Tugas</th><th>Status</th><th>Nilai (0–100)</th></tr></thead>
            <tbody>
              {data.submissions.map((item) => {
                const grade = grades[item.id] ?? item.grade ?? "";
                return <tr key={item.id}>
                  <td>{item.student.name}</td><td>{item.task.title}</td>
                  <td><span className="role-badge">{submissionStatus(item)}</span></td>
                  <td>
                    <form className="grade-control" onSubmit={(event) => submit(event, item.id, grade)}>
                      <input type="number" min={0} max={100} step={1} required value={grade}
                        aria-label={"Nilai " + item.student.name + " untuk " + item.task.title}
                        onChange={(event) => setGrades({ ...grades, [item.id]: event.target.value })} />
                      <button className="small-button" disabled={saving}>Simpan nilai</button>
                    </form>
                  </td>
                </tr>;
              })}
            </tbody>
          </table>
        </div>
        {!data.submissions.length && <p className="muted">Belum ada pengumpulan untuk kelas yang ditangani. Murid dapat mengumpulkan tugas melalui halaman Tugas Saya.</p>}
      </section>}
    </>
  );
}
