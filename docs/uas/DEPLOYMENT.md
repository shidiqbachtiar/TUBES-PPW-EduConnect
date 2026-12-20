# Deployment EduConnect

Status 13 Desember 2026. Konfigurasi lokal tersedia. Pembuatan resource, akses akun, commit, push dan deployment menunggu persetujuan. Alamat produksi akan dicatat sesudah pengujian.

## Neon dan Groq

1. Di Neon Console, gunakan project Squad Zero yang disetujui dan buat database PostgreSQL untuk produksi. Gunakan project atau branch terpisah untuk pengujian.
2. Dari **Connect**, salin connection string direct untuk migrasi lokal. Isi `DATABASE_URL` pada `backend/.env` privat dan jalankan `npm --prefix backend run migrate`. Verifikasi dengan `npx prisma migrate status` dari folder backend. Siapkan string pooled untuk runtime Render. [Neon dan Prisma](https://neon.com/docs/guides/prisma).
3. Untuk akun Admin awal, isi `SEED_ADMIN_USERNAME` dan `SEED_ADMIN_PASSWORD` privat. Jalankan `npm --prefix backend run seed -- --admin` menggunakan koneksi produksi yang telah disetujui. Buat akun akademik melalui aplikasi. Seed demo dibatasi ke PostgreSQL lokal.
4. Dari Groq Console, buat API key pada project kelompok dan isi `GROQ_API_KEY` di `backend/.env` untuk uji lokal dan di Render untuk produksi. Dokumentasi `openai/gpt-oss-20b` mencantumkan JSON Schema strict serta batas Free Plan 30 request/menit, 1.000 request/hari, 8.000 token/menit, dan 200.000 token/hari. Verifikasi kuota efektif dan akses model pada halaman Limits organisasi. [Limit Groq](https://console.groq.com/docs/rate-limits) · [Structured Outputs](https://console.groq.com/docs/structured-outputs).

## Render dan Vercel

1. Setelah perubahan disetujui, commit dan push ke repository EduConnect yang sudah ada. Pada Render, hubungkan repository dan pilih **New Web Service**, root directory `backend`, dan instance Free. Build command `npm ci --include=dev && npm run build && npm prune --omit=dev`, start command `npm start`, health check `/api/health`. Terapkan migrasi direct terlebih dahulu untuk setiap versi skema yang akan dirilis. [Render dengan Prisma](https://render.com/docs/deploy-prisma-orm) · [Render Free](https://render.com/docs/free).
2. Isi environment Render dengan `DATABASE_URL` pooled, `JWT_SECRET` acak, `JWT_EXPIRES_IN`, `GROQ_API_KEY`, `GROQ_MODEL`, dan `FRONTEND_URL`. Gunakan versi Node.js 22 LTS atau 24 LTS dan gunakan port yang diberikan Render. Deploy setelah migrasi sukses. Buka URL Render di browser dan periksa `/api/health` serta `/api/docs`.
3. Pada Vercel, impor repository yang sama, pilih root repository dan preset Vite. Pastikan akun/proyek memenuhi ketentuan Hobby atau gunakan paket yang telah disetujui. Isi `VITE_API_URL` dengan URL Render termasuk `/api`. Vercel membaca rewrite SPA dari `vercel.json`. [Vercel Vite](https://vercel.com/docs/frameworks/frontend/vite) · [Vercel Hobby](https://vercel.com/docs/plans/hobby).
4. Samakan `FRONTEND_URL` di Render dengan origin Vercel yang terbit, lalu verifikasi preflight, login dan refresh halaman bersarang. Bila domain frontend berubah, perbarui konfigurasi Render. Catat cold start yang benar-benar terukur.

Simpan rahasia langsung dalam file env lokal atau dashboard penyedia. Verifikasi seluruh role, CRUD, kelas, tugas → pengumpulan → nilai, absensi, berita, akses lintas perangkat, Groq asli, konfirmasi sebelum penyimpanan, tampilan mobile, dan status 400/401/403 dari contoh aman. Rekam bukti setelah URL dan operasi terkait benar-benar berjalan.

## Simulasi produksi lokal

Pada 13 Desember 2026, build produksi Vite dijalankan melalui preview di `127.0.0.1:4175`. NestJS dijalankan dari hasil kompilasi dengan `NODE_ENV=production` di `127.0.0.1:3041`. Kedua origin menggunakan PostgreSQL pengembangan terisolasi melalui backend.

| Pemeriksaan | Hasil |
| --- | --- |
| Health PostgreSQL dan dokumen Swagger | HTTP 200 |
| Preflight login dari origin frontend | HTTP 204 dengan header izin untuk origin frontend |
| Preflight dari origin lain | Respons tanpa header izin CORS |
| Akses langsung sebagai pengunjung ke `/murid/nilai` | Dialihkan ke login |
| Refresh `/murid/nilai` setelah masuk | HTTP 200 dan nilai demo 96 tetap terbaca, dengan 0 error JavaScript di halaman |
| Health ketika PostgreSQL uji dihentikan | HTTP 503 dengan pesan umum dan field `statusCode` serta `message` |

Simulasi ini melengkapi verifikasi lokal. Perilaku deploy pada Neon, Render, dan Vercel serta respons Groq asli menunggu akses dan persetujuan rilis.
