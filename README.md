# EduConnect

Portal akademik Squad Zero. Admin mengelola akun, kelas, berita, dan tugas. Guru mengelola tugas, penilaian, serta absensi. Murid membaca berita, mengumpulkan tugas, dan melihat nilai.

Stack aplikasi menggunakan React + Vite, NestJS REST API, Prisma + PostgreSQL, JWT, dan Swagger. AI Task Assistant untuk Guru bersifat opsional.

## Menjalankan lokal

Siapkan Node.js 22.12+ dan PostgreSQL. Buat database lokal kosong, misalnya bernama `educonnect`. Jalankan perintah dari root proyek di PowerShell.

```powershell
Copy-Item .env.example .env
Copy-Item backend/.env.example backend/.env
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))" | Set-Clipboard
```

Isi `DATABASE_URL` dengan koneksi lokal dan tempel secret acak dari clipboard ke `JWT_SECRET` di `backend/.env`. Isi `SEED_ADMIN_PASSWORD` dan `SEED_DEMO_PASSWORD` dengan nilai privat berbeda, minimal 12 karakter dan maksimal 72 byte. `GROQ_API_KEY` opsional untuk menjalankan alur non-AI. Default `VITE_API_URL` untuk pengembangan adalah `http://localhost:3000/api`. Samakan `FRONTEND_URL` dengan origin browser, misalnya `http://localhost:5173`.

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

## Finalisasi UAS

EduConnect menghubungkan alur sekolah dalam satu portal agar catatan tugas, nilai dan kehadiran dapat dipakai lintas peran. Tim Squad Zero (SE-48-04) terdiri dari Shidiq Bachtiar, Khaydir, Harsya, Arya, Nasywa, dan Hizzaz. Identitas resmi dan atribusi pekerjaan tercatat di [matriks kontribusi](docs/uas/KONTRIBUSI-ANGGOTA.md).

| Direktori | Isi |
| --- | --- |
| `src/` | Antarmuka React, rute per role, dan klien REST |
| `backend/src/` | API NestJS, JWT, otorisasi sekolah dan integrasi Groq |
| `backend/prisma/` | Skema, migrasi PostgreSQL dan seed |
| `backend/test/` | Jest unit dan integrasi PostgreSQL |
| `docs/uas/` | Audit, rancangan, hasil uji, panduan rilis dan draf pengumpulan |
| `pengumpulan/cots-2/` | Snapshot COTS 2 |

Browser → React/Vite → REST NestJS/Prisma → PostgreSQL. NestJS memanggil Groq secara terpisah untuk menghasilkan draf tugas Guru. Data tetap di server setelah refresh. Akun demo dibuat melalui seed lokal dan memakai password yang ditentukan saat setup.

- [Arsitektur](docs/uas/RANCANGAN-ARSITEKTUR.md) dan [ERD](docs/uas/DATABASE-DESIGN.md)
- [Kontrak REST](docs/uas/API-ENDPOINTS.md) dan [hak akses](docs/uas/ROLE-PERMISSIONS.md)
- [Integrasi Groq](docs/uas/INTEGRASI-LLM.md)
- [Hasil pengujian](docs/uas/HASIL-PENGUJIAN.md) dan [bukti browser](docs/screenshots/uas/README.md)
- [Audit UAS](docs/uas/AUDIT-PROJECT.md) dan [panduan deployment](docs/uas/DEPLOYMENT-GUIDE.md)

Build produksi frontend memerlukan `VITE_API_URL` HTTPS berakhiran `/api`. Untuk preview dengan API lokal, gunakan `npm.cmd run build -- --mode development`. URL produksi dicatat setelah rilis dan verifikasi selesai.
