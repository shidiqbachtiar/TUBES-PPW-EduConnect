# Hasil verifikasi COTS 2

13 Desember 2026 · EduConnect · Squad Zero · SE-48-04

## Versi Simplified · 14 Desember 2026

ZIP utama pengumpulan adalah `pengumpulan/cots-2/EduConnect-COTS-2-Simplified.zip`. Isinya 57 file, 156.961 byte, dengan SHA-256 `1f34755d6c6b9f117c000e680c63838ccb72a684e8bedeca03c5f515739f2545`. Instalasi dari lockfile dan build frontend/backend berhasil dari ekstraksi bersih. ZIP lama dan snapshot working tree sebelum refactor disimpan di `cadangan/cots-2/`. Draf kontribusi tetap di `docs/cots-2/` sampai identitas dan kontribusi aktual dikonfirmasi.

Source runtime berkurang dari 38 menjadi 33 file dan dari 2.750 menjadi 2.540 baris nonkosong (7,6%). CSS global berkurang dari 762 menjadi 587 baris nonkosong. Lint, build frontend/backend, typecheck, dan 16 tes Jest lulus. Playwright memverifikasi CRUD pengguna, kelas, berita, dan tugas, reset formulir, tiga peran, pengumpulan, persistensi nilai dan absensi setelah refresh, dan respons AI ketika key kosong. Sebelas dari 12 pasang tangkapan visual dengan data tetap identik. Satu pasang halaman berita mobile berbeda pada 181 piksel (0,04%) dengan dimensi yang sama. [Pembagian file dan draf PDF versi Simplified](PEMBAGIAN-FILE-COTS-2.md).

## Paket source code kelompok sebelum simplifikasi

`cadangan/cots-2/EduConnect-COTS-2-Source-Code.zip` berisi 62 file, 159.650 byte. SHA-256 `98c17cb0e06d7ae46ffb02e3ae6f58f860abdd3ef70fa47224d661c101ecd729`.

Pemeriksaan arsip menemukan lockfile frontend dan backend, kedua `.env.example`, konfigurasi project, source testing, Prisma schema, dua migrasi, seed, dan setup Windows. ZIP memakai daftar file yang dibutuhkan untuk menjalankan aplikasi. Hasil pemeriksaan isi mengonfirmasi ketiadaan `node_modules`, `dist`, client Prisma hasil generate, `.git`, `.env` aktif, cache, log, dan dump database. Pemeriksaan pola kredensial serta tinjauan template env juga tidak menemukan kredensial aktif. README arsip memuat setup lokal. Dokumentasi UAS, PDF kontribusi, dan panduan belajar tersedia terpisah.

## Pengujian dari hasil ekstraksi

Pengujian memakai Node.js 24.12.0 dan PostgreSQL 18.7. Dependensi frontend dan backend dipasang dengan `npm ci` dari dua lockfile. Database demo `educonnect_cots2_demo` dan database Jest `educonnect_cots2_test` berbeda dan dimulai kosong. Perubahan setelah simulasi hanya pada petunjuk fallback Vite. Semua berkas lain di ZIP final cocok byte-per-byte dengan salinan yang diuji.

| Bagian | Hasil aktual |
| --- | --- |
| Frontend | Instalasi, lint, production build dan preview lulus. Server dev pada sandbox Windows terhenti saat esbuild tidak dapat membaca direktori induk, sehingga pengujian browser memakai build melalui Vite preview dengan origin yang sama. |
| Backend | Instalasi, Prisma generate, TypeScript build, typecheck dan startup NestJS lulus. Swagger JSON dan health mengembalikan HTTP 200. |
| PostgreSQL | Kedua migrasi berhasil pada dua database kosong, skema valid, dan seed menyediakan akun Admin, Guru dan Murid. |
| Integrasi dan akses | Jest melaporkan 16 tes lulus di 3 suite, termasuk JWT dan otorisasi, validasi input, konflik, pengumpulan dan nilai lintas kelas, absensi, serta draf AI mock. |
| Browser | Login dan logout tiga role, dashboard, tambah pengguna, terbitkan berita, buat tugas, kumpulkan tugas, simpan nilai 93, lihat nilai Murid, serta catat absensi lulus. Grade dan absensi bertahan setelah refresh. Browser melaporkan nol page error. |
| Tanpa Groq key | Guru menerima pesan bahwa provider belum dikonfigurasi. Alur tugas, berita, pengumpulan, penilaian, dan absensi tetap berjalan. |

[Screenshot login hasil ekstraksi](LOGIN-COTS-2.png) · [Setup Windows](SETUP-LOKAL.md).

## Dokumen dan konfirmasi

- [Enam draf PDF dan usulan pembagian file individu](PEMBAGIAN-FILE-COTS-2.md), termasuk [draf PDF Shidiq](KONTRIBUSI-INDIVIDU-103022400044.pdf) dan [sumber Markdown](KONTRIBUSI-INDIVIDU-103022400044.md). Nilai sensitif memakai placeholder.
- [Usulan pembagian ulang untuk enam anggota](PEMBAGIAN-HALAMAN-COTS-2.md) membedakan catatan UTS dan pembagian COTS 2. Pembagian baru, nama lengkap dan NIM lima anggota lain, serta atribusi pekerjaan terkini perlu konfirmasi.
- [Panduan belajar](PANDUAN-BELAJAR-COTS-2.md). Plotting resmi menunggu tautan atau file Sheet.
- Branch `feature/integrasi-fondasi`. ZIP dan `.env` aktif diabaikan oleh Git. Commit, merge, push, dan unggah pengumpulan menunggu tindakan pengguna.
- Groq asli, deployment Neon/Render/Vercel, tes produksi online, optimasi tambahan, laporan dan presentasi akhir UAS ditunda.
