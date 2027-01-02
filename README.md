# EduConnect

EduConnect adalah portal akademik sekolah yang dikembangkan oleh Squad Zero. Admin mengelola akun, kelas, tugas, dan berita. Guru membuat tugas, memeriksa pengumpulan, memberi nilai, dan mencatat absensi. Murid membaca berita, mengumpulkan tugas, dan melihat nilai sendiri. Guru juga dapat membuat draf tugas dengan Groq, lalu meninjau dan menyimpannya dari aplikasi.

Aplikasi menggunakan React dan Vite, REST API NestJS, Prisma dan PostgreSQL, autentikasi JWT, serta dokumentasi Swagger/OpenAPI. Pengujian menggunakan Jest, Supertest, dan Playwright.

| Lokasi | Isi |
| --- | --- |
| `src/`, `public/` | Antarmuka React, routing berdasarkan peran, klien REST, dan aset |
| `backend/src/` | API NestJS, validasi, kontrol akses dan adapter Groq |
| `backend/prisma/` | Skema, migrasi PostgreSQL dan seed |
| `backend/test/`, `tests/` | Pengujian unit, integrasi API dan alur browser |
| `docs/` | [Arsitektur](docs/ARSITEKTUR.md), [REST API](docs/API-ENDPOINTS.md), [ERD](docs/ERD.md), dan [hak akses](docs/ROLE-PERMISSIONS.md) |

## Setup development

Siapkan Git, Node.js 24, npm, dan PostgreSQL. Buat database lokal kosong bernama `educonnect` menggunakan PostgreSQL.

```powershell
git clone https://github.com/shidiqbachtiar/TUBES-PPW-EduConnect.git
Set-Location TUBES-PPW-EduConnect
npm.cmd ci
npm.cmd --prefix backend ci
Copy-Item .env.example .env
Copy-Item backend/.env.example backend/.env
```

| Lokasi | Konfigurasi |
| --- | --- |
| `.env` | `VITE_API_URL=http://localhost:3000/api` |
| `backend/.env` | Isi `DATABASE_URL` dengan koneksi PostgreSQL lokal, buat `JWT_SECRET` acak, dan gunakan `FRONTEND_URL=http://localhost:5173`. |
| Seed lokal | Atur `SEED_ADMIN_PASSWORD` dan `SEED_DEMO_PASSWORD` privat yang berbeda (12 karakter hingga 72 byte). |
| Integrasi AI | Isi `GROQ_API_KEY` untuk mengaktifkan pembuatan draf. Fitur lainnya dapat digunakan tanpa key. |

```powershell
npm.cmd --prefix backend run build
npm.cmd --prefix backend run migrate
npm.cmd --prefix backend run seed -- --demo
```

Jalankan perintah berikut di terminal terpisah dari root repo.

```powershell
npm.cmd --prefix backend start
npm.cmd run dev
```

Buka [frontend lokal](http://localhost:5173) atau [Swagger lokal](http://localhost:3000/api/docs). Seed demo membuat akun Admin (`admin` atau `SEED_ADMIN_USERNAME`), Guru (`budi.santoso`, `dedi.kurniawan`) dan Murid (`alya.putri`, `citra.maharani`). Gunakan password yang diatur saat seed.

## Pengujian

```powershell
npm.cmd run lint
npm.cmd --prefix backend run build
npm.cmd --prefix backend run typecheck
npm.cmd --prefix backend test
npm.cmd run build -- --mode development
```

Jest menjalankan suite integrasi PostgreSQL jika `TEST_DATABASE_URL` diatur. Buat database lokal tersendiri dengan nama berakhiran `_test`, jalankan migrasi dengan `DATABASE_URL` yang menunjuk database tersebut, lalu jalankan Jest dengan `TEST_DATABASE_URL` ke alamat yang sama. Gunakan database lokal untuk migrasi, seed, dan fixture.

Untuk smoke test browser dengan Chrome, jalankan API lokal pada port 3042 dan Vite preview pada `127.0.0.1:4176`. Build frontend dengan `VITE_API_URL=http://127.0.0.1:3042/api` dan mode development. Selaraskan `FRONTEND_URL` backend, siapkan seed demo pada basis data tes, dan isi `UAS_ADMIN_PASSWORD` serta `UAS_DEMO_PASSWORD` sesuai seed sebelum menjalankan `npm.cmd run test:browser`.

## Produksi

Frontend memakai Vercel, backend memakai Render, dan database PostgreSQL memakai Neon. Build produksi frontend memerlukan `VITE_API_URL` HTTPS berakhiran `/api`. Render menjalankan backend dari direktori `backend` dan mengecek `/api/health`.

[EduConnect](https://educonnect-web-shidiqbachtiar.vercel.app) · [Swagger API](https://educonnect-api-gqnb.onrender.com/api/docs) · [Health API](https://educonnect-api-gqnb.onrender.com/api/health)

## Alur kontribusi

1. Sinkronkan `main` dengan `git pull --ff-only origin main`, lalu buat branch seperti `feature/nama-modul` atau `fix/nama-perbaikan`.
2. Jalankan pemeriksaan yang relevan, commit perubahan sesuai lingkupnya, lalu push branch tersebut.
3. Ajukan pull request ke `main` dengan ringkasan perubahan dan hasil uji. Minta anggota lain meninjau sebelum merge.
