import { useState } from "react";
import { api } from "../services/api";
import { formatDate } from "../services/format";

const emptyTask = { title: "", subject: "", dueDate: "", classId: "", description: "" };
const emptyDraft = { busy: false, message: "" };

export default function TasksWorkspace({ resource, teacherId }) {
  const { data, saving, save } = resource;
  const [editing, setEditing] = useState("");
  const [form, setForm] = useState(emptyTask);
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [instructions, setInstructions] = useState("");
  const [draft, setDraft] = useState(emptyDraft);
  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm({ ...form, [name]: event.target.value }),
  });
  function clear() {
    setEditing("");
    setForm(emptyTask);
    setTopic("");
    setDifficulty("");
    setInstructions("");
    setDraft(emptyDraft);
  }
  async function generate() {
    setDraft({ busy: true, message: "" });
    try {
      const result = await api("/ai/task-draft", {
        method: "POST", body: { topic, subject: form.subject, difficulty: difficulty || undefined, instructions },
      });
      setForm((task) => ({ ...task, ...result }));
      setDraft({ busy: false, message: "Draf tersedia. Periksa dan edit sebelum menyimpan." });
    } catch (error) {
      setDraft({ busy: false, message: error.message, failed: true });
    }
  }
  async function submit(event) {
    event.preventDefault();
    const body = { ...form, classId: form.classId || null };
    if (await save(editing ? "/tasks/" + editing : "/tasks", editing ? "PATCH" : "POST", body, "Tugas disimpan.")) clear();
  }
  function edit({ id, title, subject, classId, dueDate, description }) {
    setEditing(id);
    setDraft(emptyDraft);
    setForm({ title, subject, description, classId: classId || "", dueDate: dueDate.slice(0, 10) });
  }
  async function remove(id) {
    if (!window.confirm("Hapus tugas ini?")) return;
    const ok = await save("/tasks/" + id, "DELETE", undefined, "Tugas dihapus.");
    if (ok && editing === id) clear();
  }

  return (
    <div className="two-columns">
      <section className="panel">
        <h2>{editing ? "Ubah tugas" : "Tambah tugas"}</h2>
        {teacherId && !data.classes.length ? <p className="muted">Admin perlu menugaskan kelas untuk akun Guru ini.</p> :
          <form onSubmit={submit}>
            <label htmlFor="task-subject">Mata pelajaran</label>
            <input id="task-subject" {...field("subject")} required maxLength={100} />
            {teacherId && !editing && (
              <div className="section-block">
                <label htmlFor="task-topic">Topik untuk draf AI</label>
                <textarea id="task-topic" value={topic} onChange={(event) => setTopic(event.target.value)}
                  placeholder="Contoh: latihan HTML dan CSS untuk kelas X" maxLength={800} rows={3} />
                <label htmlFor="task-difficulty">Tingkat kesulitan (opsional)</label>
                <select id="task-difficulty" value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
                  <option value="">Pilih tingkat</option>
                  <option>Dasar</option>
                  <option>Menengah</option>
                  <option>Lanjutan</option>
                </select>
                <label htmlFor="task-instructions">Instruksi tambahan (opsional)</label>
                <textarea id="task-instructions" value={instructions} onChange={(event) => setInstructions(event.target.value)}
                  maxLength={400} rows={2} />
                <p className="muted small-text">Masukkan topik pembelajaran tanpa data pribadi atau kredensial.</p>
                <button type="button" className="small-button" onClick={generate}
                  disabled={draft.busy || saving || topic.trim().length < 4}>
                  {draft.busy ? "Membuat draf…" : "Buat draf dengan AI"}
                </button>
                {draft.message && <p role={draft.failed ? "alert" : "status"}
                  className={draft.failed ? "form-error" : "success-message"}>{draft.message}</p>}
              </div>
            )}
            <label htmlFor="task-title">Nama tugas</label>
            <input id="task-title" {...field("title")} required maxLength={160} />
            <label htmlFor="task-date">Tenggat</label>
            <input id="task-date" type="date" {...field("dueDate")} required />
            <label htmlFor="task-class">Kelas</label>
            <select id="task-class" {...field("classId")} required={Boolean(teacherId)}>
              <option value="">{teacherId ? "Pilih kelas" : "Semua kelas"}</option>
              {data.classes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
            <label htmlFor="task-description">Petunjuk tugas</label>
            <textarea id="task-description" rows={4} {...field("description")} maxLength={4000} />
            <button className="primary-button" disabled={saving || draft.busy}>Simpan tugas</button>
            {editing && <button type="button" className="small-button" onClick={clear}>Batal</button>}
          </form>}
      </section>
      <section className="panel">
        <h2>Daftar tugas ({data.tasks.length})</h2>
        <div className="table-wrap">
          <table className="workspace-table">
            <thead><tr><th>Tugas</th><th>Kelas</th><th>Tenggat</th><th>Aksi</th></tr></thead>
            <tbody>
              {data.tasks.map((task) => (
                <tr key={task.id}>
                  <td><strong>{task.title}</strong><br />{task.subject} · {task.author?.name || "EduConnect"}</td>
                  <td>{task.class?.name || "Semua kelas"}</td>
                  <td>{formatDate(task.dueDate)}</td>
                  <td>{!teacherId || task.authorId === teacherId ? <div className="row-actions">
                    <button className="small-button" disabled={saving || draft.busy} onClick={() => edit(task)}>Ubah</button>
                    <button className="small-button danger-button" disabled={saving || draft.busy} onClick={() => remove(task.id)}>Hapus</button>
                  </div> : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!data.tasks.length && <p className="muted">Belum ada tugas.</p>}
      </section>
    </div>
  );
}
