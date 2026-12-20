import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import { api, getToken, setToken } from "./services/api";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const ManageNews = lazy(() => import("./pages/ManageNews"));
const ManageUsers = lazy(() => import("./pages/ManageUsers"));
const ManageTasks = lazy(() => import("./pages/ManageTasks"));
const TeacherTasks = lazy(() => import("./pages/TeacherTasks"));
const TeacherSubmissions = lazy(() => import("./pages/TeacherSubmissions"));
const TeacherAttendance = lazy(() => import("./pages/TeacherAttendance"));
const StudentTasks = lazy(() => import("./pages/StudentTasks"));
const StudentGrades = lazy(() => import("./pages/StudentGrades"));
const StudentNews = lazy(() => import("./pages/StudentNews"));

const roleMap = { ADMIN: "admin", TEACHER: "guru", STUDENT: "murid" };
const homes = { admin: "/dashboard", guru: "/guru", murid: "/murid" };
const roleLabels = { admin: "Admin", guru: "Guru", murid: "Murid" };

function Layout({ children, user, onLogout }) {
  return (
    <div className="app-layout">
      <Sidebar role={user.role} userName={user.name} onLogout={onLogout} />
      <div className="main-area">
        <header className="topbar">
          <div>
            <p className="topbar-kicker">PORTAL AKADEMIK SEKOLAH</p>
            <span className="muted">Panel pengelolaan EduConnect</span>
          </div>
          <span className="role-badge">{roleLabels[user.role]}</span>
        </header>
        <main className="page-content">
          <Suspense fallback={<p role="status">Memuat halaman…</p>}>{children}</Suspense>
        </main>
      </div>
    </div>
  );
}

function AppRoutes() {
  const [profile, setProfile] = useState(null);
  const [checking, setChecking] = useState(() => Boolean(getToken()));
  const [sessionError, setSessionError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const user = profile && { ...profile, role: roleMap[profile.role], className: profile.class?.name };
  const home = user ? homes[user.role] : "/";

  function logout() {
    setToken(null);
    setProfile(null);
    setChecking(false);
    setSessionError("");
  }
  useEffect(() => {
    const expire = () => {
      logout();
      setSessionError("Sesi berakhir. Silakan masuk kembali.");
    };
    window.addEventListener("educonnect-session-expired", expire);
    const controller = new AbortController();
    if (getToken()) {
      api("/auth/me", { signal: controller.signal })
        .then((data) => {
          if (!controller.signal.aborted) setProfile(data);
        })
        .catch((error) => {
          if (!controller.signal.aborted && error.status !== 401) setSessionError(error.message);
        })
        .finally(() => {
          if (!controller.signal.aborted) setChecking(false);
        });
    }
    return () => {
      controller.abort();
      window.removeEventListener("educonnect-session-expired", expire);
    };
  }, [attempt]);

  async function login(username, password) {
    const result = await api("/auth/login", { method: "POST", body: { username, password } });
    setToken(result.accessToken);
    setProfile(result.user);
    setSessionError("");
  }

  if (checking) return <main className="login-page"><p role="status">Memeriksa sesi…</p></main>;
  if (sessionError && getToken() && !user) {
    return (
      <main className="login-page">
        <div className="login-card">
          <p role="alert">{sessionError}</p>
          <button className="primary-button" onClick={() => {
            setChecking(true);
            setAttempt((value) => value + 1);
          }}>Coba lagi</button>
          <button className="small-button" onClick={logout}>Keluar</button>
        </div>
      </main>
    );
  }

  const wrap = (role, element) => user?.role === role
    ? <Layout user={user} onLogout={logout}>{element}</Layout>
    : <Navigate to={home} replace />;

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to={home} replace /> : <Login onLogin={login} sessionError={sessionError} />} />
      <Route path="/dashboard" element={wrap("admin", <Dashboard adminName={user?.name} />)} />
      <Route path="/news" element={wrap("admin", <ManageNews />)} />
      <Route path="/users" element={wrap("admin", <ManageUsers />)} />
      <Route path="/tasks" element={wrap("admin", <ManageTasks />)} />
      <Route path="/guru" element={wrap("guru", <TeacherTasks userId={user?.id} />)} />
      <Route path="/guru/pengumpulan" element={wrap("guru", <TeacherSubmissions />)} />
      <Route path="/guru/absensi" element={wrap("guru", <TeacherAttendance />)} />
      <Route path="/murid" element={wrap("murid", <StudentTasks user={user} />)} />
      <Route path="/murid/nilai" element={wrap("murid", <StudentGrades />)} />
      <Route path="/murid/berita" element={wrap("murid", <StudentNews />)} />
      <Route path="*" element={<Navigate to={home} replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
