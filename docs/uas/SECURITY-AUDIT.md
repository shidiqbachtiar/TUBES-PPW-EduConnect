# Audit keamanan EduConnect

Penilaian 20 Desember 2026 mencakup source aktif, konfigurasi deploy, dependency, dan pemeriksaan pola kredensial pada berkas Git. [Acuan OWASP REST Security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html)

| Temuan | Tingkat | Pemeriksaan dan penanganan |
| --- | --- | --- |
| Vite 6.4.5 terdampak advisori server pengembangan | Kritis | Diperbarui ke 6.4.6. [Advisori](https://github.com/advisories/GHSA-p4f5-76q4-ffq7) |
| Semver 6.3.1 pada tooling frontend | Sedang | Lockfile diperbarui ke 6.3.2. [Advisori](https://github.com/advisories/GHSA-rfgr-cjwv-66j6) |
| Dependensi pengujian Jest dan glob | Sedang | Audit backend lengkap melaporkan 19 entri pada rantai tooling pengujian. Audit runtime dengan `--omit=dev` memberi 0 temuan. Simpan pembaruan mayor untuk perubahan tersendiri setelah uji kompatibilitas. |
| URL lokal sebagai fallback produksi | Sedang | Build produksi menolak URL kosong, URL HTTP lokal, kredensial di URL, query/hash, dan endpoint di luar `/api`. Bundle diperiksa untuk alamat API lokal. |
| Isolasi akses | Tinggi bila gagal | Backend memeriksa role JWT, akses kelas dan identitas pemilik. Jest menguji penolakan role dan pengguna lintas kelas. |
| Kebocoran data API | Tinggi bila gagal | Proyeksi profil mengecualikan hash. Validasi DTO menolak properti tambahan. Kesalahan Prisma yang dikenal dipetakan, dan error database tanpa padanan memakai pesan 503 umum. |
| XSS dan injeksi SQL | Tinggi bila gagal | Teks berita/tugas dirender React sebagai teks. Query parameter terikat melalui Prisma, dan pemeriksaan health memakai query statis. |
| Token dan pembatasan request | Sedang | JWT berumur terbatas, HS256 dengan secret privat serta bcrypt untuk password. Header bearer hanya dikirim ke URL API. Token berada di sessionStorage dan dihapus pada logout atau respons 401 sesi. Login dan AI memiliki rate limit. |
| Header dan CORS | Sedang | Helmet aktif. Simulasi mengembalikan `nosniff` dan mengizinkan satu origin yang dikonfigurasi. Origin berbeda tidak mendapat header izin. |
| Kredensial dan data anggota | Tinggi bila terbuka | Pemindaian pola key Groq, URL Neon berkredensial, token GitHub dan private key pada file teks yang dilacak tidak menghasilkan kecocokan. Empat file env yang dilacak adalah contoh di root dan arsip COTS 2. Dokumen akademik memuat identitas yang memang diminta untuk penilaian. Periksa izin publikasi dokumen identitas sebelum rilis. |

Audit frontend setelah patch menghasilkan 0 temuan dari npm. Pemindaian pola tidak setara dengan validasi semua gambar, arsip biner, dan setiap commit historis. Pengujian produksi dan konfigurasi penyedia menunggu persetujuan. [Hasil pengujian](HASIL-PENGUJIAN.md)

## Audit dependency lanjutan

Audit penuh backend menghasilkan **19 entri sedang** yang berasal dari satu advisori pada `glob@7.2.3`. Audit dengan `--omit=dev` menghasilkan **0 entri**. Runtime terisolasi dipasang dengan `npm ci --omit=dev`. Pohon terpasang tidak memuat Jest atau glob. [CVE-2026-144291](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g)

| Kaitan pada rantai tooling | Paket yang dilaporkan | Entri |
| --- | --- | ---: |
| Root advisory | `glob` | 1 |
| Jalur coverage | `test-exclude`, `babel-plugin-istanbul`, `babel-jest`, `@jest/transform` | 4 |
| Orkestrasi Jest | `jest`, `jest-cli`, `create-jest`, `@jest/core`, `jest-config`, `jest-runner`, `jest-runtime`, `jest-resolve-dependencies`, `@jest/reporters` | 9 |
| Assertion dan runner tes | `@jest/expect`, `@jest/globals`, `jest-snapshot`, `jest-circus` | 4 |
| Integrasi TypeScript | `ts-jest` | 1 |

`npm audit fix --dry-run --package-lock-only --ignore-scripts` menawarkan 0 perubahan kompatibel. Versi perbaikan glob yang tersedia adalah 14.0.6, di luar rentang yang diminta Jest 29 dan test-exclude 6. `test-exclude` memanggil `promisify(require('glob'))`, sedangkan seri baru mengekspos API bernama. Override lintas major berpotensi merusak coverage dan discovery tes. Saran npm yang mengganti Jest ke 25 dan ts-jest ke 25 juga mengubah major. Lockfile backend dipertahankan. Rilis Render mengompilasi dengan tooling lalu memangkas development dependency melalui `npm prune --omit=dev`. [npm prune](https://docs.npmjs.com/cli/v11/commands/npm-prune/)

## Pemeriksaan publikasi Git

API key ditemukan di working copy `backend/.env.example` dan dipindahkan ke `backend/.env` yang diabaikan Git. Nilai pada template dikosongkan. Pemeriksaan exact match pada index dan histori lokal template tidak menemukan key tersebut. Perintah awal yang mencakup diff template sempat dijalankan sebelum lokasi key diketahui. Isinya ditahan dari laporan. Rotasi key sebelum dipakai di produksi.

Pemindaian kandidat commit menggunakan pola Groq, GitHub token, JWT, private key, URL Neon berkredensial, dan exact match key lokal. Teks PDF dibaca dan XML di dalam DOCX/PPTX ikut diperiksa. Screenshot baru ditinjau secara visual dan hanya memuat akun seed, draf akademik, serta data sintetis. Identitas anggota pada dokumen LMS tetap informasi akademik yang perlu persetujuan publikasi. Pemeriksaan terautentikasi melalui GitHub CLI masih mendapat HTTP 401. Ref publik berhasil diambil dan ikut dipindai.

### Pemeriksaan rotasi

Key saat ini cocok hanya dengan berkas lokal `backend/.env` dalam pemindaian workspace. Berkas tersebut diabaikan Git. Empat template env berisi placeholder. Pemindaian exact match dan pola kredensial mencakup working tree, berkas kandidat baru, index, histori ref dan reflog lokal. Teks PDF dan isi arsip DOCX/PPTX diperiksa. Pada pemeriksaan ulang setelah fetch, 203 berkas kandidat sumber dan 2.503 blob Git terverifikasi tanpa kecocokan. OCR Windows membaca 79 screenshot, halaman PDF, dan gambar tertanam tanpa kecocokan pola kredensial. Hasil ini merupakan bukti pemindaian pola, bukan penjamin bahwa OCR mendeteksi setiap bentuk kredensial.
