# Panduan deployment UAS

Gunakan [panduan penyedia dan simulasi](DEPLOYMENT.md) bersama pengaturan versi ini. Jalankan migrasi produksi, seed akun produksi, commit, push, dan deployment setelah persetujuan.

1. Siapkan domain frontend Vercel dan database Neon khusus EduConnect. Salin URL direct TLS untuk migrasi dan URL pooled TLS untuk runtime. Simpan keduanya di konfigurasi privat masing-masing. Verifikasi kedua migrasi pada database baru sebelum seed akun Admin dengan password privat.
2. Di Render, pilih Web Service dan direktori `backend`. Pakai Node 24.x, build `npm ci --include=dev && npm run build && npm prune --omit=dev`, start `npm start`, dan health check `/api/health`. Isi `NODE_ENV=production`, `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `FRONTEND_URL`, `GROQ_API_KEY`, dan `GROQ_MODEL`. Gunakan `PORT` yang disediakan Render. [Render Web Services](https://render.com/docs/web-services)
3. Di Vercel, gunakan preset Vite, root repositori, Node 24.x, install `npm ci`, build `npm run build` dan output `dist`. Isi `VITE_API_URL` dengan URL HTTPS Render berakhiran `/api`. Build memvalidasi alamat ini. `vercel.json` menangani refresh rute React Router. [Vercel Vite](https://vercel.com/docs/frameworks/frontend/vite)
4. Periksa health, Swagger, origin CORS yang sah, refresh halaman bersarang, dan alur tiga role. Periksa Network tanpa menampilkan header Authorization. Uji Groq asli dan simpan bukti URL produksi dan respons yang telah disamarkan.

Build lokal yang memerlukan API HTTP memakai `npm run build -- --mode development`. Gunakan `npm run build` untuk paket deploy. URL produksi belum terverifikasi.

## Konfigurasi rilis yang disiapkan

| Penyedia | Paket dan proyek | Pengaturan |
| --- | --- | --- |
| Neon | Free, proyek dan database khusus EduConnect | Koneksi TLS. Simpan URL direct untuk perintah migrasi yang dijalankan terpisah. Isi URL pooled pada `DATABASE_URL` Render. Verifikasi kedua migrasi dan catat hasil `prisma migrate status` setelah persetujuan. |
| Render | Free Web Service khusus EduConnect, root `backend` | Node 24.x. Build `npm ci --include=dev && npm run build && npm prune --omit=dev`. Start `npm start`. Health check `/api/health`. Server memakai `PORT` dari Render dan mendengarkan di `0.0.0.0`. |
| Vercel | Hobby untuk proyek kuliah, root repositori | Node 24.x, preset Vite, install `npm ci`, build `npm run build`, output `dist`. `vercel.json` menangani refresh rute SPA. |

Isi `NODE_ENV=production`, `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `FRONTEND_URL`, `GROQ_API_KEY`, dan `GROQ_MODEL` di Render. Gunakan origin Vercel persis, tanpa path atau trailing slash, untuk `FRONTEND_URL`. Gunakan URL HTTPS Render yang berakhiran `/api` sebagai `VITE_API_URL` di Vercel. Key Groq, secret JWT dan database URL hanya disimpan di konfigurasi privat backend. `SEED_ADMIN_USERNAME` dan `SEED_ADMIN_PASSWORD` digunakan saat bootstrap tersendiri setelah migrasi disetujui.

Build Render menyertakan tooling untuk Prisma generate dan TypeScript, kemudian memangkas development dependency dari artefak runtime. Untuk layanan Free, jalankan migrasi direct dari workstation sesudah persetujuan dengan lockfile dan runtime Node yang sama. Urutannya adalah persetujuan commit/push, siapkan konfigurasi EduConnect, migrasi dan bootstrap, deploy backend, cek health/CORS, deploy frontend, lalu ulangi ketiga peran dan Groq di URL publik. Nonaktifkan Auto-Deploy pada Render saat menyiapkan layanan. Penautan proyek Git di Vercel dilakukan setelah izin deploy karena penautan dapat memicu build dan rilis. Laporan dan presentasi tetap draf sampai uji produksi dan kontribusi individu lengkap.

Dokumentasi penyedia: [Neon Free](https://neon.com/docs/introduction/plans), [Neon Prisma](https://neon.com/docs/guides/prisma), [Render Free](https://render.com/docs/free), [Vercel Hobby](https://vercel.com/docs/plans/hobby).

## Pemeriksaan pra-rilis

Konfigurasi diverifikasi dari `package.json`, `backend/package.json`, `backend/src/main.ts`, `backend/prisma.config.ts`, `backend/prisma/seed.mjs`, dan `vercel.json`. Lingkungan uji memakai Node.js 24.24.0 dan npm 11.21.3. Pilih Node 24.x pada kedua layanan.

- **Neon Free.** Gunakan database EduConnect khusus dan koneksi TLS. Koneksi direct dipakai oleh workstation untuk `npm --prefix backend run migrate` dan `npm --prefix backend exec -- prisma migrate status`. Lakukan keduanya setelah persetujuan. Untuk runtime, berikan URL pooled sebagai `DATABASE_URL` pada Render. Batas Free mencakup 1 GB penyimpanan, 100 CU-hours per proyek per bulan, 5 GB transfer publik, serta scale-to-zero setelah 5 menit. [Neon Plans](https://neon.com/docs/introduction/plans)
- **Render Free.** Root `backend`. Perintah instalasi dijalankan di build command `npm ci --include=dev && npm run build && npm prune --omit=dev`. Start `npm start` menjalankan `dist/main.js`. Health check `/api/health`. Layanan Free tidur setelah 15 menit tanpa lalu lintas dan bisa memerlukan sekitar satu menit untuk aktif. Jam Free 750 per workspace per bulan. Fitur pre-deploy command tersedia pada layanan berbayar, sehingga migrasi EduConnect Free dijalankan terpisah dari workstation. [Render Free](https://render.com/docs/free) · [Render deploys](https://render.com/docs/deploys)
- **Vercel Hobby.** Root repositori, preset Vite, `npm ci`, `npm run build`, output `dist`. Vercel menyajikan build statis dan rewrite ke `index.html` untuk rute SPA. Hobby cocok untuk penggunaan pribadi nonkomersial dan tidak menyediakan fitur kolaborasi tim. Aplikasi UAS tidak membutuhkan fungsi Vercel. [Vercel Hobby](https://vercel.com/docs/plans/hobby)
- **Bootstrap produksi.** Sesudah migrasi, jalankan `npm --prefix backend run seed -- --admin` dari checkout yang telah dibangun dengan URL Neon direct, `SEED_ADMIN_USERNAME` terpilih, dan `SEED_ADMIN_PASSWORD` yang kuat dan sementara. Seed menolak username yang sudah dipakai akun non-Admin serta tidak merotasi password Admin yang sudah ada. Simpan password di pengelola rahasia dan keluarkan variabel seed setelah bootstrap. Seed `--demo` ditolak pada produksi.
- **CORS dan rahasia.** Masukkan origin HTTPS Vercel persis pada `FRONTEND_URL` di Render. Hanya URL API HTTPS Render dengan akhiran `/api` yang menjadi `VITE_API_URL` frontend. Isi key Groq dan secret JWT dari pengelola rahasia backend setelah rilis disetujui. Gunakan proyek EduConnect sendiri di ketiga penyedia.

Penggunaan kuota, kondisi cold start, dan origin aktual perlu dicek lagi pada URL rilis. Persiapan ini tidak membuat resource atau menjalankan SQL pada Neon.
