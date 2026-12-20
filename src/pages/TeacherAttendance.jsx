import { useState } from "react";
import PageHeading from "../components/PageHeading";
import RemoteStatus from "../components/RemoteStatus";
import { useData } from "../services/useData";

const statuses = { HADIR: "Hadir", IZIN: "Izin", SAKIT: "Sakit", ALPA: "Alpa" };

export default function TeacherAttendance() {
  const roster = useData("/classes", "/users");
  const [choice, setChoice] = useState("");
  const [date, setDate] = useState(() => new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Jakarta" }).format(new Date()));
  const classes = roster.data?.classes ?? [];
  const classId = classes.some((item) => item.id === choice) ? choice : classes[0]?.id;
  const resource = useData(classId && date ? "/attendance?" + new URLSearchParams({ classId, date }) : null);
  const students = roster.data?.users.filter((user) => user.classId === classId) ?? [];
  const saved = new Map(resource.data?.attendance?.map((item) => [item.studentId, item.status]));

  return (
    <>
      <PageHeading eyebrow="RUANG GURU" title="Absensi Kelas"
        description="Catat kehadiran Murid untuk kelas dan tanggal yang dipilih." />
      <RemoteStatus resource={roster} />
      {roster.data && <section className="panel">
        {!classId ? <p className="muted">Belum ada kelas yang ditangani.</p> : <>
          <div className="role-form">
            <div><label htmlFor="attendance-class">Kelas</label>
              <select id="attendance-class" value={classId} onChange={(event) => setChoice(event.target.value)}>
                {classes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </div>
            <div><label htmlFor="date">Tanggal absensi</label>
              <input id="date" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
            </div>
          </div>
          {date && <RemoteStatus resource={resource} />}
          {date && resource.data && <div className="table-wrap section-block">
            <table className="workspace-table">
              <thead><tr><th>Nama murid</th><th>Kelas</th><th>Status kehadiran</th></tr></thead>
              <tbody>
                {students.map((student) => <tr key={student.id}>
                  <td>{student.name}</td><td>{student.class.name}</td>
                  <td>
                    <select value={saved.get(student.id) || ""} disabled={resource.saving}
                      aria-label={"Kehadiran " + student.name} onChange={(event) =>
                        resource.save("/attendance/" + student.id, "PUT",
                          { classId, date, status: event.target.value }, "Absensi disimpan.")
                      }>
                      <option value="" disabled>Belum dicatat</option>
                      {Object.entries(statuses).map(([status, label]) => <option key={status} value={status}>{label}</option>)}
                    </select>
                  </td>
                </tr>)}
              </tbody>
            </table>
            {!students.length && <p className="muted">Belum ada Murid pada kelas ini.</p>}
          </div>}
        </>}
      </section>}
    </>
  );
}
