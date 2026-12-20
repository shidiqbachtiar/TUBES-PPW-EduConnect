# EduConnect

Tugas Besar II (UAS) · Perancangan dan Pemrograman Web

Program Studi Rekayasa Perangkat Lunak · Telkom University

Squad Zero · SE-48-04 · 13 Desember 2026

Shidiq Bachtiar (103022400044), Khaydir, Harsya, Arya, Nasywa, dan Hizzaz. Lima nama lengkap dan NIM menunggu konfirmasi anggota sesuai dokumen UTS. Laporan ini merekam hasil lokal. Status pengumpulan final menunggu bukti produksi dan kontribusi.

## 1. Deskripsi aplikasi

EduConnect membantu sekolah mengelola informasi, distribusi tugas, pengumpulan, nilai, dan kehadiran. Admin mengatur konten dan akun. Guru menangani kelas yang ditugaskan kepadanya. Murid membaca informasi dan memantau progres pribadi. Tugas Besar I menggunakan React dan penyimpanan browser. Tugas Besar II memindahkan autentikasi dan data akademik ke REST API dan PostgreSQL.

Repository kelompok: [TUBES-PPW-EduConnect](https://github.com/shidiqbachtiar/TUBES-PPW-EduConnect).

## 2. Teknologi dan arsitektur

React 18.3.1, Vite 6.4.5, React Router 7.18.7, NestJS 11, TypeScript 5.9, Prisma 7.10.1, PostgreSQL 18.7 development, JWT, bcrypt, Swagger, dan Groq. Target layanan adalah Vercel, Render, dan Neon.

`React → NestJS REST API → Prisma → PostgreSQL`

`NestJS → Groq → normalisasi → form Guru → simpan melalui REST`

Guru menangani satu atau beberapa Class. Murid memiliki satu Class. Task terhubung ke Class pilihan atau berlaku global. Submission menghubungkan Task dan Murid serta mencatat kelas saat pengumpulan. Grade berada pada Submission. Attendance merujuk Murid, Class, dan tanggal unik. News dibaca semua role yang login. [Diagram dan ERD](ERD.md).

## 3. Implementasi fitur

- Admin memakai CRUD pengguna, kelas, berita, dan tugas, serta melihat data aktual pada dashboard.
- Guru membuat tugas untuk kelas yang ditangani, memberi nilai, dan mencatat absensi. Tugas Admin juga tampil sesuai cakupan kelas.
- Murid membaca berita, melihat tugas sesuai kelas, menandai pengumpulan, dan membaca nilai pribadi. Alur pengumpulan UTS dipertahankan sebagai tanda kirim.
- API mendokumentasikan auth, health, pengguna, kelas, berita, tugas, pengumpulan, absensi, dan AI. CRUD memakai Prisma dan relasi database. [Daftar operasi](API-ENDPOINTS.md).

![Dashboard Admin](../screenshots/uas/02-dashboard-admin.png)

![Pengumpulan dan penilaian Guru](../screenshots/uas/11-penilaian.png)

## 4. Authentication dan security

Login memverifikasi bcrypt dan menerbitkan JWT yang berlaku terbatas. API membaca profil dari database untuk setiap permintaan terproteksi. Guard memeriksa role dan service memeriksa cakupan kelas serta kepemilikan. DTO melakukan trim teks, normalisasi username, whitelist, validasi tanggal, tipe dan panjang. React merender konten sebagai teks. Helmet, origin CORS yang terbatas, batas frekuensi login dan AI, serta error handler menjaga batas API. Referensi data akademik membuat penghapusan yang konflik menghasilkan 409.

Frontend memakai sessionStorage per tab untuk JWT. Kredensial database, secret JWT, dan key Groq disimpan di server. Role diputuskan oleh backend. [Matriks akses](ROLE-PERMISSIONS.md).

Audit dependency produksi frontend dan backend tidak menemukan advisory. Audit lengkap backend masih mencatat advisory moderate pada dependensi Jest melalui glob. Prisma dinaikkan ke 7.10.1 dan dependency Effect di konfigurasi CLI dipin ke patch yang lolos audit produksi.

## 5. Integrasi Groq

AI Task Assistant menerima topik dari Guru dan meminta keluaran JSON Schema berupa judul dan petunjuk dari model `openai/gpt-oss-20b`. Backend membatasi panjang topik, durasi permintaan, dan frekuensi, kemudian menormalisasi field. Provider menerima topik dan instruksi sistem. Guru dapat menyunting hasil pada form dan menyimpan lewat operasi tugas yang terpisah.

Jest menguji provider mock, fallback, key tidak valid, batas waktu, pemisahan pesan sistem dan topik, hak akses, dan keadaan database sebelum serta setelah simpan. Pengujian provider asli menunggu API key project.

![Draf AI dengan respons mock](../screenshots/uas/07-draf-ai-mock.png)

## 6. Testing

Jest lulus 16 tes dalam 3 suite. Pengujian mencakup API dengan PostgreSQL terisolasi, unit AI, dan logika frontend. Status 400, 401, 403, 404, dan 409 diuji. Prisma schema validation dan dua migrasi lokal berhasil. Frontend production build, backend production build, typecheck, dan lint frontend lulus.

Playwright menjalankan login tiga role, publikasi berita, draf mock, simpan tugas ke database, pengumpulan, penilaian 96, pembacaan nilai, dan absensi yang bertahan setelah reload. Permintaan akun Admin dari Murid menghasilkan 403. Rute nilai dimuat ulang di viewport 390 px tanpa overflow halaman. Swagger UI dibuka. [Indeks bukti](../screenshots/uas/README.md).

![Nilai Murid di perangkat mobile](../screenshots/uas/14-mobile-refresh.png)

## 7. Optimization

Halaman autentikasi memuat kode inti dan halaman role dimuat sesuai rute. Pengambilan data mengikuti halaman yang meminta, dengan pemilihan field profil Prisma dan indeks untuk kelas, tugas, pengumpulan, absensi, dan berita. Build pembanding dengan dependency yang sama menghasilkan JS awal 213,73 kB (68,06 kB gzip) dengan impor statis. Build lazy menghasilkan 191,81 kB (63,48 kB gzip). Pembanding UTS tercatat 191,78 kB (60,47 kB gzip). Median FCP dan LCP pengujian lokal berubah dari 228 ms menjadi 188 ms dengan variasi antarsampel. Lighthouse gagal terhubung, sehingga skor dan TBT belum tersedia. [Metode dan pengukuran browser](PERFORMA.md).

## 8. Deployment

Neon, Render, dan Vercel menunggu akses akun, persetujuan publikasi, serta verifikasi layanan. Konfigurasi SPA rewrite dan langkah environment, migrasi dan health tersedia. URL produksi dan bukti cold start belum tersedia. [Panduan deployment](DEPLOYMENT.md).

## 9. Kontribusi anggota

Pada UTS, Shidiq mengintegrasikan aplikasi, Khaydir mengerjakan pengguna dan berita, Harsya menangani dashboard serta tugas Admin, Arya menangani tugas dan nilai Guru, Nasywa menangani absensi, dan Hizzaz mengerjakan ruang Murid. Kontribusi UAS dan commit tiap anggota menunggu konfirmasi. [Usulan pembagian](PEMBAGIAN-TUGAS.md) · [Kontribusi terverifikasi](KONTRIBUSI-ANGGOTA.md).

## 10. Setup

1. Pasang Node.js 22.12+ dan PostgreSQL. Salin masing-masing .env.example dan isi koneksi, secret JWT, URL API, serta origin. Isi Groq API key dari project yang disetujui untuk uji provider asli.
2. Jalankan `npm ci` dan `npm --prefix backend ci`. Jalankan `npm --prefix backend run build` dan `npm --prefix backend run migrate`. Tambahkan password seed privat untuk mode demo lokal atau bootstrap Admin.
3. Jalankan `npm --prefix backend start` dan `npm run dev` di terminal terpisah. Buka `http://localhost:5173` dan Swagger di `http://localhost:3000/api/docs`.
4. Jalankan `npm run lint` serta `npm --prefix backend test`. Untuk integrasi, terapkan migrasi ke database terisolasi berakhiran _test dan set TEST_DATABASE_URL ke sana. Ikuti [README](../../README.md) untuk seed dan konfigurasi.

## 11. Kesimpulan

EduConnect telah menjalankan alur tiga role dengan data persisten di PostgreSQL lokal, autentikasi dan otorisasi server, serta draf AI yang menunggu konfirmasi Guru. Integrasi Groq asli, tahap produksi, identitas lengkap, dan bukti kontribusi individu masih perlu diselesaikan sebelum pengumpulan.

## Referensi

- [NestJS](https://docs.nestjs.com/) dan [Prisma ORM](https://www.prisma.io/docs/orm)
- [Groq Structured Outputs](https://console.groq.com/docs/structured-outputs) dan [rate limits](https://console.groq.com/docs/rate-limits)
- [Prisma pada Neon](https://neon.com/docs/guides/prisma), [Render](https://render.com/docs/deploy-prisma-orm), dan [Vercel Vite](https://vercel.com/docs/frameworks/frontend/vite)

## Catatan revisi 20 Desember 2026

Draf ini mengikuti spesifikasi resmi yang berbobot 20% kelompok dan 80% individu. Pada verifikasi ulang, dua migrasi Prisma diterapkan ke PostgreSQL 18.7 khusus tes dan 16 tes Jest lulus. Draf AI menerima konteks mata pelajaran, tingkat kesulitan, dan instruksi tambahan. Frontend memvalidasi alamat backend saat build produksi. [Bukti verifikasi ulang](HASIL-PENGUJIAN.md) · [Audit keamanan](SECURITY-AUDIT.md) · [Panduan deployment](DEPLOYMENT-GUIDE.md)

Uji lokal tambahan mengonfirmasi Groq asli dan penyimpanan setelah revisi. Bukti provider pada laporan dan presentasi biner masih mengikuti versi draf. [Bukti Groq terbaru](INTEGRASI-LLM.md)

## Catatan regresi integrasi lokal

Merge lokal untuk PR #7 mempertahankan perubahan halaman dari main melalui UI yang memakai REST, serta lulus 16 tes Jest, Playwright tiga peran, build kedua aplikasi, dan satu uji draf Groq asli. Laporan tetap draf sampai production testing dan atribusi individu terverifikasi. [Hasil regresi](HASIL-PENGUJIAN.md)
