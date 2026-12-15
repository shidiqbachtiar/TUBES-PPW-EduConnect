import { NavLink } from "react-router-dom";
const menus = {
  admin: [
    ["/dashboard", "Dashboard"],
    ["/news", "Manajemen Berita"],
    ["/users", "Manajemen Pengguna"],
    ["/tasks", "Manajemen Tugas"],
  ],
  guru: [
    ["/guru", "Tugas & Materi"],
    ["/guru/pengumpulan", "Pengumpulan & Nilai"],
    ["/guru/absensi", "Absensi Kelas"],
  ],
  murid: [
    ["/murid", "Tugas Saya"],
    ["/murid/nilai", "Nilai Saya"],
    ["/murid/berita", "Berita Sekolah"],
  ],
};
const names = { admin: "Administrator", guru: "Guru", murid: "Murid" };
export default function Sidebar({
  role = "admin",
  userName = "Demo",
  onLogout,
}) {
  return (
    <aside className="sidebar">
      <NavLink to={menus[role][0][0]} className="brand">
        EduConnect
      </NavLink>
      <p className="sidebar-label">{role.toUpperCase()}</p>
      <nav className="sidebar-nav" aria-label={`Menu ${role}`}>
        {menus[role].map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div>
          <strong>{userName}</strong>
          <span>{names[role]}</span>
        </div>
        <button className="text-button" onClick={onLogout}>
          Keluar
        </button>
      </div>
    </aside>
  );
}
