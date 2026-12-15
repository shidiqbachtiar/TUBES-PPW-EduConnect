import { useState } from "react";

export default function Login({ onLogin, sessionError }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await onLogin(username, password);
    } catch (error) {
      setError(error.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="login-page">
      <form className="login-card" onSubmit={submit}>
        <div className="brand login-brand">EduConnect</div>
        <p className="eyebrow">PORTAL AKADEMIK SEKOLAH</p>
        <h1>Selamat datang</h1>
        <p className="muted">Masuk menggunakan akun yang didaftarkan oleh Admin.</p>
        <label htmlFor="username">Username</label>
        <input id="username" autoComplete="username" value={username}
          onChange={(event) => setUsername(event.target.value)} required />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" autoComplete="current-password" value={password}
          onChange={(event) => setPassword(event.target.value)} required />
        {(error || sessionError) && <p role="alert" className="form-error">{error || sessionError}</p>}
        <button className="primary-button" type="submit" disabled={busy}>{busy ? "Memeriksa…" : "Masuk"}</button>
      </form>
    </div>
  );
}
