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

## Pengerjaan ulang 20 Desember 2026

Cocokkan baseline dan rubrik dengan [matriks audit](AUDIT-PROJECT.md). Kerjakan secara berurutan:

1. Validasi URL build produksi dan tinjau dependency dengan audit terbaru.
2. Lengkapi konteks draft AI dan uji kompatibilitas request topik saja.
3. Jalankan build/lint/typecheck, validasi/generate/migrasi Prisma di basis data uji dan Jest.
4. Jalankan alur browser pada tiga peran dan viewport desktop, tablet, dan mobile. Simpan bukti yang diambil tanpa kredensial.
5. Perlakukan hasil kerja lokal sebagai bukti sebelum rilis. Tutup penilaian individu setelah tiap anggota mengonfirmasi identitas serta menyertakan implementasi dan bukti yang dapat diverifikasi.
6. Lakukan uji Groq asli setelah key privat disiapkan dan diizinkan, lalu migrasi dan rilis setelah persetujuan. Perbarui versi akhir laporan/presentasi dengan hasil produksi dan konfirmasi anggota sebelum unggah LMS.

## Finalisasi dan persetujuan rilis

Verifikasi lokal mencakup Groq asli, role, DTO, limit, regresi tiga peran, migrasi PostgreSQL terisolasi, build rilis, dan pemeriksaan dependency runtime. [Hasil pengujian](HASIL-PENGUJIAN.md) · [Audit keamanan](SECURITY-AUDIT.md)

Lanjutkan publikasi hanya setelah persetujuan commit dan push. Cek lagi akses GitHub dan domain tujuan, gunakan Neon/Render/Vercel khusus EduConnect, lalu minta persetujuan untuk migrasi dan deployment. Setelah release, ulangi production testing dan konfirmasi bukti individu. Pertahankan laporan serta presentasi sebagai draf sampai keduanya lengkap.

### Kandidat commit

Repository `shidiqbachtiar/TUBES-PPW-EduConnect`, branch `feature/integrasi-fondasi`, HEAD `1e4ca53`, tanpa staging baru. Akses remote masih perlu autentikasi ulang setelah GitHub CLI mengembalikan HTTP 401.

Pisahkan implementasi, konfigurasi, dan tes dari dokumen serta screenshot. Pesan yang disarankan adalah `feat(uas): finalisasi aplikasi EduConnect dan pengujian lokal` dan `docs(uas): catat verifikasi Groq, audit, dan kesiapan rilis`. Daftar mencakup perubahan aplikasi, tes, dan dokumentasi lokal yang akan ditinjau untuk commit. File env privat, cache, output build, dan fixture berada di luar daftar.

<details>
<summary>Daftar file kandidat commit</summary>

```text
.env.example
backend/.env.example
backend/src/ai.ts
backend/src/dto.ts
backend/test/ai.spec.ts
backend/test/api.e2e.spec.ts
docs/screenshots/uas/README.md
docs/screenshots/uas/verifikasi-2026-12-20/01-login.png
docs/screenshots/uas/verifikasi-2026-12-20/02-admin.png
docs/screenshots/uas/verifikasi-2026-12-20/03-akun-dan-kelas.png
docs/screenshots/uas/verifikasi-2026-12-20/04-berita-admin.png
docs/screenshots/uas/verifikasi-2026-12-20/05-tugas-admin.png
docs/screenshots/uas/verifikasi-2026-12-20/06-ai-tanpa-key.png
docs/screenshots/uas/verifikasi-2026-12-20/07-draf-ai-fixture.png
docs/screenshots/uas/verifikasi-2026-12-20/08-tugas-guru.png
docs/screenshots/uas/verifikasi-2026-12-20/09-murid.png
docs/screenshots/uas/verifikasi-2026-12-20/10-penilaian.png
docs/screenshots/uas/verifikasi-2026-12-20/11-absensi.png
docs/screenshots/uas/verifikasi-2026-12-20/12-nilai-mobile-refresh.png
docs/screenshots/uas/verifikasi-2026-12-20/13-tugas-tablet.png
docs/screenshots/uas/verifikasi-2026-12-20/14-swagger.png
docs/screenshots/uas/verifikasi-2026-12-20/15-health.png
docs/screenshots/uas/verifikasi-2026-12-20/16-api-401.png
docs/screenshots/uas/verifikasi-2026-12-20/groq/01-draf-groq-asli.png
docs/screenshots/uas/verifikasi-2026-12-20/groq/02-draf-diedit-dan-tersimpan.png
docs/uas/API-ENDPOINTS.md
docs/uas/AUDIT-PROJECT.md
docs/uas/DATABASE-DESIGN.md
docs/uas/DEPLOYMENT.md
docs/uas/DEPLOYMENT-GUIDE.md
docs/uas/HASIL-PENGUJIAN.md
docs/uas/INTEGRASI-LLM.md
docs/uas/KONTRIBUSI-ANGGOTA.md
docs/uas/LAPORAN-TUGAS-BESAR-II.md
docs/uas/PERFORMANCE-OPTIMIZATION.md
docs/uas/PERSIAPAN-TANYA-JAWAB.md
docs/uas/PRESENTASI-UAS.pptx
docs/uas/RENCANA-PENGERJAAN.md
docs/uas/SECURITY-AUDIT.md
docs/uas/SKENARIO-DEMO.md
docs/uas/STATUS-VERIFIKASI.md
package.json
package-lock.json
pengumpulan/uas/README.md
public/fonts/Inter-OFL.txt
README.md
src/assets/inter-latin.woff2
src/components/TasksWorkspace.jsx
src/index.css
src/pages/StudentGrades.jsx
src/services/api.js
tests/uas-browser.cjs
vite.config.js
```

</details>

## Pemeriksaan `origin/main` sebelum pull request

Fetch hanya memperbarui branch tracking. `origin/main` kini menunjuk `ecb7856`, sedangkan `origin/feature/integrasi-fondasi` masih pada `1e4ca53`. Dari merge base `f1a5b6d`, main memiliki 16 commit yang belum ada di branch fitur, dan branch fitur memiliki satu commit sebelum kandidat lokal dipublikasikan. Simulasi three-way atas commit saat ini mendeteksi sembilan halaman yang berubah pada kedua sisi, dengan marker konflik tekstual.

| Area | Halaman beririsan |
| --- | --- |
| Admin | `ManageNews.jsx`, `ManageTasks.jsx`, `ManageUsers.jsx` |
| Guru | `TeacherAttendance.jsx`, `TeacherSubmissions.jsx`, `TeacherTasks.jsx` |
| Murid | `StudentGrades.jsx`, `StudentNews.jsx`, `StudentTasks.jsx` |

Usulan judul PR: **Finalisasi EduConnect UAS dan integrasi perubahan halaman anggota**. Gunakan kembali [PR #7](https://github.com/shidiqbachtiar/TUBES-PPW-EduConnect/pull/7), dari `feature/integrasi-fondasi` ke `main`. GitHub melaporkan `mergeable=false` dan `mergeable_state=dirty`. Masukkan rangkuman perpindahan ke REST/PostgreSQL, Groq asli, pengujian tiga peran, dan risiko toolkit Jest di badan PR.

Untuk penyelesaian konflik, gunakan branch integrasi terpisah setelah disetujui. Gabungkan berdasarkan perubahan per halaman, pertahankan perilaku REST/otorisasi dari branch fitur dan tinjau perubahan UI dari main bersama pemiliknya. Jalankan kembali Jest dan E2E setelah resolusi. Setelah review, bawa resolusi yang disepakati ke branch fitur agar PR #7 diperbarui. Gunakan merge commit saat PR sudah layak dan disetujui agar histori kedua cabang tetap dapat dirunut. Main memuat commit anggota yang belum diintegrasikan dan belum layak untuk merge langsung.

### Status setelah integrasi lokal

Remote branch fitur memuat `07d48c7` dan `57a29fd`, diverifikasi dari SHA branch dan head PR #7. Worktree terpisah `.local-test/uas-main` memuat branch lokal `integration/uas-main`, yang menggabungkan `57a29fd` dan `origin/main` pada `ecb7856`. Resolusi sembilan halaman menjaga operasi melalui REST, cakupan kelas, JWT, dan penyimpanan PostgreSQL. [Rekonsiliasi per modul](KONTRIBUSI-ANGGOTA.md)

Gunakan PR #7 yang sama. Setelah hasil integrasi disetujui, branch fitur dapat di-fast-forward ke hasil integrasi lokal dan dipush ulang tanpa force. PR akan berubah setelah pembaruan tersebut. Merge ke main, migrasi Neon, dan rilis provider tetap menunggu persetujuan tersendiri.
