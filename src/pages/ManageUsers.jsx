import { useState } from "react";
import PageHeading from "../components/PageHeading";
import RemoteStatus from "../components/RemoteStatus";
import { useData } from "../services/useData";
import { matchesSearch } from "../services/format";

const emptyUser = { name: "", role: "STUDENT", classId: "", subject: "", username: "", password: "" };
const emptyClass = { name: "", teacherId: "" };
const roleLabel = { STUDENT: "Murid", TEACHER: "Guru" };

export default function ManageUsers() {
  const resource = useData("/users", "/classes");
  const { data, save, saving } = resource;
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyUser);
  const [editing, setEditing] = useState(null);
  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm({ ...form, [name]: event.target.value }),
  });
  const filtered = (data?.users ?? []).filter((user) =>
    matchesSearch([user.name, roleLabel[user.role], user.class?.name, user.subject, user.username].join(" "), search)
  );
  function reset() {
    setEditing(null);
    setForm(emptyUser);
  }
  function edit({ id, name, role, classId, subject, username }) {
    setEditing(id);
    setForm({ ...emptyUser, name, role, username, classId: classId ?? "", subject: subject ?? "" });
  }
  async function submit(event) {
    event.preventDefault();
    const { role, classId, subject, password, ...body } = form;
    if (!editing) body.role = role;
    if (role === "STUDENT") body.classId = classId;
    else body.subject = subject;
    if (password || !editing) body.password = password;
    const ok = await save(editing ? "/users/" + editing : "/users", editing ? "PATCH" : "POST", body,
      editing ? "Akun diperbarui." : "Akun berhasil dibuat. Pengguna sekarang dapat masuk.");
    if (ok) reset();
  }
  async function remove(user) {
    if (!window.confirm("Hapus akun " + user.name + "?")) return;
    const ok = await save("/users/" + user.id, "DELETE", undefined, "Akun dihapus.");
    if (ok && editing === user.id) reset();
  }
  return (
    <>
      <PageHeading eyebrow="DATA PENGGUNA" title="Manajemen Pengguna"
        description="Kelola akun Guru dan Murid serta penugasan kelas." />
      <RemoteStatus resource={resource} />
      {data && <>
        <div className="two-columns">
          <section className="panel">
            <h2>{editing ? "Ubah pengguna" : "Tambah pengguna"}</h2>
            <form onSubmit={submit}>
              <label htmlFor="name">Nama lengkap</label>
              <input id="name" {...field("name")} required maxLength={100} />
              <label htmlFor="role">Role</label>
              <select id="role" {...field("role")} disabled={Boolean(editing)}>
                <option value="STUDENT">Murid</option><option value="TEACHER">Guru</option>
              </select>
              {form.role === "STUDENT" ? <>
                <label htmlFor="user-class">Kelas</label>
                <select id="user-class" {...field("classId")} required>
                  <option value="">Pilih kelas</option>
                  {data.classes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                </select>
              </> : <>
                <label htmlFor="user-subject">Mata pelajaran</label>
                <input id="user-subject" {...field("subject")} maxLength={100} />
              </>}
              <label htmlFor="username">Username</label>
              <input id="username" {...field("username")} required autoComplete="off" minLength={3} maxLength={50} />
              <label htmlFor="password">{editing ? "Password baru (opsional)" : "Password"}</label>
              <input id="password" {...field("password")} type="password" autoComplete="new-password"
                required={!editing} minLength={8} maxLength={72} />
              <button className="primary-button" disabled={saving}>{editing ? "Simpan akun" : "Buat akun"}</button>
              {editing && <button type="button" className="small-button" onClick={reset}>Batal</button>}
            </form>
          </section>
          <section className="panel">
            <h2>Daftar akun</h2>
            <label htmlFor="search">Cari pengguna</label>
            <input id="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Nama, role, username…" />
            <p className="muted small-text">{filtered.length} akun</p>
            {filtered.map((user) => (
              <div className="user-row" key={user.id}>
                <div>
                  <strong>{user.name}</strong>
                  <span>{roleLabel[user.role]} · {user.class?.name || user.subject || "—"}</span>
                  <small>Username: {user.username}</small>
                </div>
                <div className="row-actions">
                  <button className="small-button" disabled={saving} onClick={() => edit(user)}>Ubah</button>
                  <button className="small-button danger-button" disabled={saving} onClick={() => remove(user)}>Hapus</button>
                </div>
              </div>
            ))}
            {!filtered.length && (
              <div className="empty-state">
                <strong>Pengguna tidak ditemukan</strong>
                <p className="muted">Tambahkan akun atau coba kata kunci lain.</p>
              </div>
            )}
          </section>
        </div>
        <ClassPanel classes={data.classes} teachers={data.users.filter((user) => user.role === "TEACHER")} resource={resource} />
      </>}
    </>
  );
}

function ClassPanel({ classes, teachers, resource: { save, saving } }) {
  const [editing, setEditing] = useState("");
  const [form, setForm] = useState(emptyClass);
  function clear() {
    setEditing("");
    setForm(emptyClass);
  }
  function edit(item) {
    setEditing(item.id);
    setForm({ name: item.name, teacherId: item.teacherId ?? "" });
  }
  async function submit(event) {
    event.preventDefault();
    if (await save(editing ? "/classes/" + editing : "/classes", editing ? "PATCH" : "POST",
      { name: form.name, teacherId: form.teacherId || null }, "Kelas disimpan.")) clear();
  }
  async function remove(item) {
    if (!window.confirm("Hapus kelas " + item.name + "?")) return;
    const ok = await save("/classes/" + item.id, "DELETE", undefined, "Kelas dihapus.");
    if (ok && editing === item.id) clear();
  }
  return (
    <section className="panel section-block">
      <h2>Penugasan kelas</h2>
      <form className="role-form" onSubmit={submit}>
        <div><label htmlFor="section-name">Nama kelas</label>
          <input id="section-name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required maxLength={80} /></div>
        <div><label htmlFor="section-teacher">Guru</label>
          <select id="section-teacher" value={form.teacherId} onChange={(event) => setForm({ ...form, teacherId: event.target.value })}>
            <option value="">Belum ditugaskan</option>
            {teachers.map((teacher) => <option value={teacher.id} key={teacher.id}>{teacher.name}</option>)}
          </select></div>
        <button className="primary-button" disabled={saving}>{editing ? "Simpan kelas" : "Tambah kelas"}</button>
        {editing && <button type="button" className="small-button" onClick={clear}>Batal</button>}
      </form>
      {classes.map((item) => (
        <div className="user-row" key={item.id}>
          <div><strong>{item.name}</strong><span>{item.teacher?.name || "Belum ada Guru"}</span></div>
          <div className="row-actions">
            <button className="small-button" onClick={() => edit(item)}>Ubah kelas</button>
            <button className="small-button danger-button" disabled={saving} onClick={() => remove(item)}>Hapus kelas</button>
          </div>
        </div>
      ))}
      {!classes.length && <p className="muted">Belum ada kelas.</p>}
    </section>
  );
}
