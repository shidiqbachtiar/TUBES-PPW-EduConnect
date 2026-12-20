# EduConnect - Kontribusi Individu COTS 2

**Draf untuk konfirmasi kelompok**

Nama Shidiq Bachtiar - NIM 103022400044 - Kelas SE-48-04

Login, logout, pemulihan sesi, dan routing tiga peran.

Tabel memuat usulan tanggung jawab versi Simplified. Atribusi pengerjaan terkini menunggu konfirmasi.

**File tercatat pada UTS** src/App.jsx, src/main.jsx, src/store.js, README.md.

## Frontend - usulan

| Nomor | Nama file | Path file |
| --- | --- | --- |
| 1 | `App.jsx` | `src/App.jsx` |
| 2 | `Login.jsx` | `src/pages/Login.jsx` |
| 3 | `api.js` | `src/services/api.js` |
| 4 | `Sidebar.jsx` | `src/components/Sidebar.jsx` |

## Backend - usulan

| Nomor | Nama file | Path file |
| --- | --- | --- |
| 1 | `auth.ts` | `backend/src/auth.ts` |
| 2 | `app.ts` | `backend/src/app.ts` |
| 3 | `main.ts` | `backend/src/main.ts` |

## Key .env Frontend

| Key .env | Contoh lokal |
| --- | --- |
| `VITE_API_URL` | `http://localhost:3000/api` |

## Key .env Backend

| Key .env | Contoh lokal |
| --- | --- |
| `DATABASE_URL` | `postgresql://USERNAME:PASSWORD@localhost:5432/educonnect` |
| `JWT_SECRET` | `<secret-acak-minimal-32-karakter>` |
| `JWT_EXPIRES_IN` | `3600` |
| `PORT` | `3000` |
| `FRONTEND_URL` | `http://localhost:5173` |
| `GROQ_API_KEY` | `<key-opsional-atau-kosong>` |
| `GROQ_MODEL` | `openai/gpt-oss-20b` |
| `SEED_ADMIN_USERNAME` | `admin` |
| `SEED_ADMIN_PASSWORD` | `<password-demo-admin>` |
| `SEED_DEMO_PASSWORD` | `<password-demo-guru-murid>` |
| `TEST_DATABASE_URL` | `postgresql://USERNAME:PASSWORD@localhost:5432/educonnect_test` |
| `NODE_ENV` | `development` |
| `RENDER` | `Kosong pada setup lokal` |
