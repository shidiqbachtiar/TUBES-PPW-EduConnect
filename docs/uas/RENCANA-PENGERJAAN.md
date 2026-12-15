# Rencana pengerjaan EduConnect UAS

Audit menggunakan PDF spesifikasi UAS di Downloads, PDF UTS di folder induk, lembar tugas, peer review, dan kode EduConnect pada branch `feature/integrasi-fondasi`. Remote dicocokkan dengan lembar tugas. Saat audit terdapat 14 file sumber berubah dan dua PDF belum dilacak. Node 24.12.0 dan npm 11.6.2 tersedia. Vite 6.4.5 berhasil membangun baseline dengan `--configLoader native` (JS 191,78 kB / 60,47 kB gzip, CSS 9,78 kB / 2,66 kB gzip). Playwright membuka login. DevTools browser mencatat favicon 404 dan dua peringatan migrasi React Router.

| Area | Kondisi awal | Kriteria selesai |
| --- | --- | --- |
| Login dan rute | Kredensial demo dalam LocalStorage, profil sesi ditentukan browser | JWT bertenggat, bcrypt, profil API dan pembatasan role di server |
| Pengguna, berita, tugas | Admin dapat menambah dan menghapus. Pencarian pengguna di browser. Dashboard Admin memakai data statis | CRUD Prisma dan dashboard aktual |
| Guru | Daftar tugas dan pengumpulan lintas kelas. Nilai tersimpan ketika diketik. Absensi tanpa filter kepemilikan | Akses kelas di server, nilai disimpan dengan tombol dan absensi persisten |
| Murid | Pengumpulan berupa tanda kirim, berita bersama dan nilai dari store browser | Tugas sesuai kelas, pengumpulan unik dan nilai milik sendiri |
| RoleWorkspace | Prototipe lama tanpa rute aktif | Pensiunkan setelah seluruh alur aktif terhubung API |
| Pengujian, AI dan produksi | Belum ada implementasi | Jest, Swagger, draf Groq dengan konfirmasi Guru, bukti browser dan deployment aktif |

Penilaian PDF mencakup 20 poin kelompok dan 80 individu. Checklist individu memuat REST, Prisma CRUD, DTO dan sanitasi, error handling, testing dan fitur LLM. Checklist kelompok memuat JWT, Swagger, CORS/env, optimasi, deployment dan integrasi LLM. Pengumpulan berupa GitHub, laporan PDF/Word dan presentasi.

Urutan pengerjaan adalah desain skema dan akses, API dan migrasi, integrasi halaman React, uji lintas peran, bukti kinerja, laporan, lalu verifikasi produksi. Gunakan cluster PostgreSQL pengujian terisolasi. Akun Neon, Groq, Render, Vercel serta persetujuan commit/push/deployment diperlukan untuk bukti produksi. Risiko utama mencakup data lama yang tersimpan per browser, pembatasan paket gratis, dan kontribusi individu yang perlu dikonfirmasi anggota.
