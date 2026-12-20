const baseUrl = (import.meta.env.VITE_API_URL || (import.meta.env.MODE === "development" ? "http://localhost:3000/api" : "/api")).replace(/\/$/, "");
const sessionKey = "educonnect_access_token";

export function getToken() {
  return sessionStorage.getItem(sessionKey);
}

export function setToken(token) {
  if (token) sessionStorage.setItem(sessionKey, token);
  else sessionStorage.removeItem(sessionKey);
}

export async function api(path, { method = "GET", body, signal } = {}) {
  const token = getToken();
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";
  let response;
  try {
    response = await fetch(`${baseUrl}${path}`, {
      method, headers, signal, body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error("API tidak terjangkau. Periksa koneksi dan coba lagi.");
  }
  if (response.status === 204) return undefined;
  const payload = await response.json().catch(() => null);
  if (response.ok) return payload;
  if (response.status === 401 && token && token === getToken() && path !== "/auth/login") {
    window.dispatchEvent(new Event("educonnect-session-expired"));
  }
  const message = Array.isArray(payload?.message) ? payload.message.join(". ") : payload?.message;
  const error = new Error(message || (response.status === 403 ? "Akses ditolak." : "Permintaan gagal."));
  error.status = response.status;
  throw error;
}
