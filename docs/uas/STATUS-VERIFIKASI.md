# Status verifikasi EduConnect UAS

## Audit, rancangan, dan implementasi (A–I)

| Bagian | Bukti |
| --- | --- |
| A–B · Audit dan gap awal | [Rencana pengerjaan](RENCANA-PENGERJAAN.md). Dashboard memakai data statis, sementara login dan operasi akademik memakai browser sebagai penyimpanan. PDF UAS menjelaskan pembobotan 20/80 dan checklist. |
| C · Fitur lama | Desain dasar, navigasi dan tiga role, berita, akun, dashboard, tugas, tanda pengumpulan, nilai, absensi. |
| D · Implementasi | REST dan PostgreSQL untuk seluruh alur aktif, pengelolaan penugasan kelas, DTO, JWT, Swagger, dan AI Task Assistant. |
| E–F · Struktur dan versi | React di root, NestJS di `backend/`, dokumentasi dan bukti di `docs/`. [README](../../README.md) dan [laporan](LAPORAN-TUGAS-BESAR-II.md). |
| G–I · Database, endpoint, akses | [ERD](ERD.md), [REST API](API-ENDPOINTS.md), [hak akses](ROLE-PERMISSIONS.md), dan [alur arsitektur](RANCANGAN-ARSITEKTUR.md). |

## Integrasi, pengujian, dan produksi (J–R)

| Bagian | Hasil |
| --- | --- |
| J · Authentication dan authorization | Login berhasil untuk tiga role. JWT hilang/kedaluwarsa ditolak. Role dan data lintas kelas dibatasi, dan Murid hanya melihat pengumpulan sendiri. |
| K · Integrasi React dan API | Playwright menjalankan publikasi berita, tugas, pengumpulan, nilai, absensi, dan navigasi mobile. Pengumpulan, nilai, dan absensi tersimpan di PostgreSQL. |
| L · AI | Validasi, timeout, fallback, otorisasi, dan human-in-the-loop lulus dengan mock. Uji provider asli menunggu key Groq. |
| M · Pengujian | [Output Jest](../screenshots/uas/hasil-jest.txt), lint frontend, typecheck backend, production build lokal, validasi skema, migrasi, dan Swagger. |
| N · Optimasi | [Baseline, build akhir dan kontrol pemecahan kode](PERFORMA.md). Skor Lighthouse dan TBT belum tersedia. |
| O–R · Neon, Render, Vercel, dan URL | Simulasi dengan build produksi lokal lulus untuk CORS, refresh rute dan health ketika database aktif atau berhenti. Deployment dan URL publik menunggu akses serta persetujuan. [Langkah konfigurasi dan bukti simulasi](DEPLOYMENT.md). |

## Pengumpulan, kontribusi, dan tindakan (S–Z)

| Bagian | Bukti atau status |
| --- | --- |
| S · Screenshot | [Indeks screenshot dan log](../screenshots/uas/README.md). |
| T · Laporan | [Markdown](LAPORAN-TUGAS-BESAR-II.md) · [PDF](LAPORAN-TUGAS-BESAR-II.pdf) · [DOCX](LAPORAN-TUGAS-BESAR-II.docx). |
| U · Presentasi | [PPTX](PRESENTASI-TUGAS-BESAR-II.pptx). |
| V–W · Pembagian dan kontribusi | [Usulan enam anggota](PEMBAGIAN-TUGAS.md), [catatan terverifikasi](KONTRIBUSI-ANGGOTA.md). Kontribusi individu UAS dan lima identitas lengkap perlu konfirmasi. |
| X · Checklist | REST, Prisma CRUD, DTO, sanitasi, error handling, testing, JWT, Swagger, CORS/env, dan optimasi terverifikasi lokal. Integrasi LLM lulus dengan mock. Bukti provider, deployment, dan atribusi individu belum final. |
| Y · Git | Perubahan berada di working tree pada `feature/integrasi-fondasi`. Remote cocok dengan lembar tugas. Commit/push menunggu persetujuan. |
| Z · Keputusan | Key Groq di file env privat, akses Neon/Render/Vercel, persetujuan publikasi, dan data anggota terverifikasi. |

## Verifikasi 20 Desember 2026

Audit terbaru menggunakan [matriks ketertelusuran](AUDIT-PROJECT.md) dan [hasil pengujian](HASIL-PENGUJIAN.md). Patch Vite dan semver, konteks draf AI, serta validasi URL build didokumentasikan di [audit keamanan](SECURITY-AUDIT.md) dan [integrasi LLM](INTEGRASI-LLM.md). Gunakan [indeks pengumpulan](../../pengumpulan/uas/README.md) untuk status draf dan bukti yang masih menunggu.

Finalisasi lokal terbaru mengonfirmasi Groq asli, status 400/403/429 dan edit sebelum simpan. Status rilis publik dan atribusi anggota masih menunggu verifikasi. [Bukti Groq](INTEGRASI-LLM.md) · [Matriks kontribusi](KONTRIBUSI-ANGGOTA.md)

## Integrasi lokal untuk PR #7

GitHub mengonfirmasi `57a29fd` sebagai head PR #7 sesudah push branch fitur. Merge lokal `8962039` pada `integration/uas-main` menyelesaikan sembilan konflik dengan `origin/main` `ecb7856` dan lulus regresi. Hasil integrasi menunggu persetujuan push sebelum isi PR berubah. [Pengujian integrasi](HASIL-PENGUJIAN.md) · [Rekonsiliasi anggota](KONTRIBUSI-ANGGOTA.md)
