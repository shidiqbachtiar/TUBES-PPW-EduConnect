# EduConnect

Portal akademik Squad Zero. Admin mengelola akun, kelas, berita, dan tugas. Guru mengelola tugas, penilaian, serta absensi. Murid membaca berita, mengumpulkan tugas, dan melihat nilai.

Stack aplikasi menggunakan React + Vite, NestJS REST API, Prisma + PostgreSQL, JWT, dan Swagger. AI Task Assistant untuk Guru bersifat opsional.

## Menjalankan lokal

Siapkan Node.js 22.12+ dan PostgreSQL. Buat database lokal kosong, misalnya bernama `educonnect`. Jalankan perintah dari root proyek di PowerShell.

```powershell
Copy-Item .env.example .env
Copy-Item backend/.env.example backend/.env
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

Isi `DATABASE_URL` dan `JWT_SECRET` di `backend/.env` dengan koneksi lokal dan secret acak yang dihasilkan. Isi `SEED_ADMIN_PASSWORD` dan `SEED_DEMO_PASSWORD` dengan nilai privat berbeda, minimal 12 karakter dan maksimal 72 byte. Biarkan `GROQ_API_KEY` kosong untuk COTS 2. Default `VITE_API_URL` adalah `http://localhost:3000/api`; `FRONTEND_URL` di backend harus sama dengan origin browser, misalnya `http://localhost:5173`.

```powershell
npm.cmd ci
npm.cmd --prefix backend ci
npm.cmd --prefix backend run build
npm.cmd --prefix backend run migrate
npm.cmd --prefix backend run seed -- --demo
```

Build backend juga menjalankan Prisma generate. Jalankan `npm.cmd --prefix backend start` dan `npm.cmd run dev` pada dua terminal. Buka [frontend](http://localhost:5173) dan [Swagger](http://localhost:3000/api/docs).

| Peran | Username demo | Password |
| --- | --- | --- |
| Admin | `admin` atau `SEED_ADMIN_USERNAME` | Nilai `SEED_ADMIN_PASSWORD` |
| Guru | `budi.santoso`, `dedi.kurniawan` | Nilai `SEED_DEMO_PASSWORD` |
| Murid | `alya.putri`, `citra.maharani` | Nilai `SEED_DEMO_PASSWORD` |

Untuk build/preview jika Vite dev terhalang izin Windows dan untuk menjalankan Jest dengan database tes terpisah, lihat [panduan setup COTS 2](docs/cots-2/SETUP-LOKAL.md).
