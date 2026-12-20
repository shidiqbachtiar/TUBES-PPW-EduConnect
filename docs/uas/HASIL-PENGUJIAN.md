# Hasil pengujian EduConnect UAS

20 Desember 2026, Windows, Node.js 24.24.0, npm 11.21.3, dan PostgreSQL 18.7 lokal. Pengujian memakai database baru `educonnect_uas_1220_test` pada cluster lokal di port 55432.

| Pemeriksaan | Hasil aktual |
| --- | --- |
| Instalasi frontend dan backend | `npm ci` awal gagal karena cache global di luar izin tulis. Keduanya lulus dengan cache workspace. Lockfile terbaru frontend juga lulus `npm ci` di direktori terisolasi karena preview mengunci native module Rollup pada direktori utama Windows. |
| ESLint frontend | Lulus. |
| Type check, Prisma generate dan build backend | Lulus. |
| Prisma validate dan migrate deploy lokal | Skema valid dan dua migrasi berhasil diterapkan pada database uji yang baru. |
| Jest | 3 suite lulus. 16 tes lulus, 0 gagal, 0 dilewati. Waktu 37,606 detik. Terdiri dari 3 logika frontend, 8 unit AI dan 5 integrasi REST. |
| Build produksi frontend | Lulus dengan URL HTTPS contoh, 60 modul. Build menolak URL HTTP lokal dan URL kosong. Native config loader menjadi default karena bundler konfigurasi gagal membaca direktori induk pada sandbox Windows. |
| Build dan preview terhubung ke API lokal | Build dengan mode development lulus. Health API mengembalikan status ok. |
| CORS dan Helmet | Preflight lokal HTTP 204, origin frontend diizinkan, origin asing tanpa header izin. Header `nosniff` tersedia. |
| Audit dependency | Frontend 0 temuan setelah patch. Backend runtime 0 temuan, audit menyeluruh 19 entri sedang pada tooling pengujian. |
| Groq asli | Lulus pada backend lokal. Lihat hasil verifikasi lanjutan di bawah. |
| Produksi | Not Verified. Menunggu persetujuan rilis dan URL publik. |

Suite integrasi menguji login, role, JWT kedaluwarsa, Swagger, duplikasi, DTO, CRUD, batas kelas, kepemilikan, nilai 0, dan absensi. Suite AI memakai respons simulasi untuk timeout, key kosong, penolakan provider, kuota dan kontrak payload. Verifikasi Groq asli tercatat di bagian finalisasi lokal.

## Mengulang uji browser

Gunakan database lokal khusus uji yang sudah dimigrasikan dan di-seed dengan `npm.cmd --prefix backend run seed -- --demo`. Gunakan seed Admin bawaan (`admin`) dan pertahankan key Groq kosong agar skenario 503 berjalan. Siapkan Chrome. Dalam terminal backend, gunakan `PORT=3042`, `FRONTEND_URL=http://127.0.0.1:4176` dan konfigurasi backend untuk database uji, kemudian jalankan backend hasil build.

Di terminal frontend, jalankan:

```powershell
$env:VITE_API_URL = 'http://127.0.0.1:3042/api'
npm.cmd run build -- --mode development
npm.cmd run preview -- --host 127.0.0.1 --port 4176 --strictPort
```

Dalam terminal ketiga, tetapkan `UAS_ADMIN_PASSWORD` dan `UAS_DEMO_PASSWORD` dengan password dari seed lokal tanpa menampilkannya. Jalankan `npm.cmd run test:browser`. Skrip memakai prefix unik untuk data uji dan menghapus akun, kelas, tugas Admin, dan berita uji yang dibuatnya. Riwayat tugas, pengumpulan, nilai, dan absensi disimpan di basis data uji. Screenshot tersimpan di `.local-test/browser-evidence/`.

### Verifikasi browser lokal

Playwright melalui Chrome menjalankan satu skenario lintas peran dengan REST dan PostgreSQL lokal. Alur mencakup login dan logout tiga role, CRUD akun dan kelas, CRUD berita, CRUD tugas Admin, pembuatan dan pembaruan tugas Guru, pengumpulan, pemberian nilai, absensi, refresh nilai 96, dan pengalihan Murid dari rute Admin. Swagger terbuka dan API profil tanpa token mengembalikan 401. Viewport 1280, 768, dan 390 px diuji. Pada 390 px, tabel nilai tampil tanpa scroll horizontal. [Bukti browser](../screenshots/uas/README.md#verifikasi-ulang-20-desember-2026)

Respons draf sukses disimulasikan secara eksplisit di Playwright. HTTP 503 ketika key kosong berasal dari backend. Setelah Guru menyunting draf, penyimpanan memakai REST dan PostgreSQL lokal. Ini melengkapi tes integrasi draf melalui backend dengan provider fixture.

Health endpoint kembali memberikan HTTP 503 dengan pesan umum setelah cluster PostgreSQL pengujian dihentikan. Sebelumnya endpoint mengembalikan HTTP 200 saat cluster lokal berjalan.

## Finalisasi lokal 20 Desember 2026

| Pemeriksaan ulang | Hasil |
| --- | --- |
| Lint frontend, build frontend untuk rilis, generate Prisma, build backend, typecheck dan Prisma validate | Lulus. Bundle rilis tidak memuat URL API localhost. |
| Migrasi PostgreSQL 18.7 | Dua migrasi lulus pada database uji khusus yang baru. |
| Jest | 3 suite lulus, 16 tes lulus, 0 gagal, 0 dilewati, 30,065 detik. |
| Runtime backend tanpa tooling Jest | `npm ci --omit=dev` dan start hasil kompilasi lulus. Health mengonfirmasi koneksi database. Jest dan glob tidak terpasang. |
| E2E lokal pada runtime tersebut | Playwright lulus untuk tiga peran, CRUD, pengumpulan, nilai, absensi, refresh dan routing. Draf sukses pada tes regresi ini memakai fixture. Key kosong dari server memicu 503. |
| Groq asli | Daftar model 200, draf 200 dalam 1.242 ms, simpan revisi 201, hapus tugas uji 204. Jumlah baris tugas 5 → 5 → 6 → 5. |
| Kontrol AI | DTO 400, Admin dan Murid masing-masing 403, request keenam 429, canary tidak muncul dalam skenario yang diuji. Efek kuota/timeout provider diuji dengan fixture Jest. |
| Preflight dari origin yang diizinkan | 204 dengan `Access-Control-Allow-Origin` untuk frontend. Origin lain tidak mendapat header izin. |
| Audit | Backend lengkap 19 entri sedang dari satu advisori glob. Backend runtime 0. [Audit keamanan](SECURITY-AUDIT.md) |

Integrasi Groq asli berjalan tanpa intersepsi Playwright. Regresi yang memakai fixture dijalankan setelah backend live dihentikan. [Bukti Groq](INTEGRASI-LLM.md) · [Indeks screenshot](../screenshots/uas/README.md)

Seluruh fixture pada database `educonnect_uas_live_1220_test` dibersihkan dengan menghapus basis data temporer tersebut setelah semua pengujian selesai. Katalog PostgreSQL mengonfirmasi database sudah tidak tercatat. Proses API, preview, dan cluster uji dihentikan.

## Verifikasi ulang sebelum publikasi

Build backend dan satu permintaan draf dengan key Groq yang sudah dirotasi lulus. Pengujian penutupan sebelumnya tercatat 16/16 Jest, regresi tiga peran, dan 0 temuan pada dependency runtime backend. Audit penuh masih melaporkan 19 entri sedang dari satu advisori glob pada tooling Jest. [Uji key baru](INTEGRASI-LLM.md) · [Audit dependency](SECURITY-AUDIT.md)

## Regresi setelah integrasi `origin/main`

Merge lokal `8962039` pada `integration/uas-main` memiliki induk `57a29fd` (head PR #7) dan `ecb7856` (`origin/main`). Sembilan konflik frontend direkonsiliasi sebelum regresi. Tidak ada perubahan terhadap kontrak API, skema, migrasi, atau autentikasi.

| Pemeriksaan | Hasil aktual |
| --- | --- |
| Instalasi dari lockfile frontend dan backend | `npm ci` lulus pada worktree terpisah. |
| Lint dan build frontend | Lulus. Bundle produksi bebas URL API lokal dan permintaan stylesheet font eksternal. |
| Build backend, Prisma generate, Prisma validate dan typecheck | Lulus. |
| Migrasi basis data lokal | Kedua migrasi lulus di PostgreSQL 18.7 pada `educonnect_uas_integrasi_1220_test`. |
| Jest | 3 suite lulus, 16 tes lulus, 0 gagal, 0 dilewati, 25,268 detik. |
| Playwright | Lulus untuk Admin, Guru dan Murid, operasi CRUD, pengumpulan, penilaian, absensi, refresh, logout, tablet/mobile dan Swagger. Konfirmasi hapus berita menyebut judul, dan membatalkan konfirmasi mempertahankan berita. |
| Groq asli | JWT Guru diterima; draf dari `openai/gpt-oss-20b` mendapat 200 dalam 820 ms. Simpan revisi mendapat 201 dan hapus mendapat 204. Jumlah tugas 6 → 6 → 7 → 6. |
| Pembersihan | API dan preview dihentikan. Setelah regresi, hanya database temporer integrasi yang dihapus dan dicek dari katalog PostgreSQL. |

Tes browser memakai fixture AI yang sudah ada untuk regresi deterministik. Tes Groq asli menjalankan API hasil merge pada proses terpisah, dengan key privat dibaca dari konfigurasi EduConnect dan JWT Guru diperoleh melalui login. Hasil tidak mewakili production testing.
