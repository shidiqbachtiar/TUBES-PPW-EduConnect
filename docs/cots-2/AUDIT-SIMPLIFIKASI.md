# Audit simplifikasi EduConnect

14 Desember 2026 · branch `feature/integrasi-fondasi` · usulan sebelum persetujuan refactoring.

## Baseline terukur

Baris dihitung dari file teks UTF-8. Baris nonkosong mencakup kode, komentar, dan markup. Frontend runtime meliputi `src/` dan `index.html`; backend runtime meliputi `backend/src/*.ts`. CSS sudah termasuk dalam frontend. Seed, skema, tes, konfigurasi kode, migrasi, dan file hasil generate dihitung terpisah.

| Cakupan | File | Baris total | Baris nonkosong |
| --- | ---: | ---: | ---: |
| Frontend runtime | 30 | 1.916 | 1.869 |
| Backend runtime | 8 | 1.002 | 881 |
| **Source runtime** | **38** | **2.918** | **2.750** |
| CSS global, bagian dari frontend | 1 | 765 | 762 |
| Seed dan skema Prisma | 2 | 215 | 192 |
| Tes Jest | 3 | 260 | 239 |
| Konfigurasi kode yang dihitung pada pembagian | 3 | 33 | 31 |
| **Cakupan kontribusi COTS 2** | **46** | **3.426** | **3.212** |
| Migrasi SQL | 2 | 193 | 143 |
| TypeScript hasil generate Prisma | 14 | 12.657 | 11.571 |

Konfigurasi kode mencakup `vite.config.js`, `eslint.config.js`, dan `backend/prisma.config.ts`. Manifest, lockfile, contoh env, aset, dan dokumentasi berada di luar hitungan kode. Dependensi langsung yang dideklarasikan berjumlah **35**. Frontend memiliki 3 dependency runtime dan 7 dev dependency. Backend memiliki 15 runtime dan 10 dev dependency. Belum ada dependency yang terbukti dapat dihapus. Sebagian dipakai lewat konfigurasi atau integrasi framework, termasuk RxJS dan reflect-metadata pada NestJS, Prisma CLI untuk generate/migrasi, serta Jest dan paket tipe untuk build atau tes.

Arsip pengumpulan SHA-256 `98c17cb0e06d7ae46ffb02e3ae6f58f860abdd3ef70fa47224d661c101ecd729` cocok byte-per-byte dengan kode runtime, schema, seed, dan tes saat diaudit. Verifikasi COTS 2 sebelumnya melaporkan build frontend/backend lulus, 16 tes pada 3 suite, serta alur tiga role di Playwright. Pemeriksaan kali ini bersifat statis. [Bukti pengujian baseline](HASIL-VERIFIKASI.md).

## Perubahan yang diusulkan

| Bagian | Bukti audit | Tindakan setelah persetujuan |
| --- | --- | --- |
| Komponen sisa UTS | `TaskCard.jsx` dan `UserCard.jsx` hanya muncul pada deklarasinya. Halaman aktif merender tabel tugas serta baris akun secara langsung. | Hapus dua file dan selector yang hanya mendukung komponen tersebut. |
| Komponen satu penggunaan | `EmptyState.jsx` hanya dipakai `ManageUsers.jsx`. `StatCard.jsx` hanya dipakai `RoleWorkspace.jsx`. `Topbar.jsx` hanya dipakai layout di `App.jsx`. | Pindahkan markup persis ke konteks pemanggil, dengan fungsi lokal jika membantu keterbacaan. Penggabungan mengurangi tiga file. |
| Komponen dan hook bersama | `PageHeading.jsx`, `NewsCard.jsx`, `RemoteStatus.jsx`, `RoleWorkspace.jsx`, `TasksWorkspace.jsx`, dan `useData.js` punya beberapa pemanggil. `format.js` dipakai UI dan tes, sedangkan `mockData.js` juga dipakai seed. | Pertahankan batas file tersebut. Pertahankan pembatalan request usang dan refresh setelah mutasi di `useData`. |
| Form dan aksi tabel | `ManageUsers.jsx`, `ManageNews.jsx`, dan `TasksWorkspace.jsx` punya handler penghapusan dengan konfirmasi, simpan, dan reset. Beberapa aksi memakai kondisi berlapis dalam JSX. `ClassPanel` menyimpan dua field form dan ID edit. | Pindahkan aksi yang sukar dibaca ke handler bernama. Satukan dua field kelas hanya jika membuat edit/reset lebih jelas. Pertahankan pola state form yang sudah sederhana dan seluruh konfirmasi, status, pesan, serta data payload. |
| Sesi dan request | `src/services/api.js` sudah satu API client. Effect di `App.jsx` memulihkan sesi dan mengatur clean-up; effect di `useData.js` menangani fetch berdasarkan resource. | Rapikan percabangan pemulihan sesi setempat jika lebih jelas. Pertahankan batas 401 login, sesi kedaluwarsa, dan error koneksi. |
| CSS | Pemindaian parser CSS dan referensi JSX menemukan 16 blok sepanjang 86 baris tanpa pemakai pada halaman aktif, termasuk `.single-column`, `.full-width`, `.logo-mark`, `.tiny`, `.demo-credentials`, `.task-row`, dan `.user-info`. Ada deklarasi ulang pada login, stats, news, tabel, pesan sukses, dan tombol hapus. | Hapus selector yang sudah dipastikan mati, termasuk selector mati pada daftar campuran. Konsolidasikan nilai efektif dengan mempertahankan specificity, urutan cascade, dan rentang media query. Pertahankan font Inter dan pengecualiannya. |
| Backend | File runtime terpanjang adalah `academics.ts` (249 baris), `school.ts` (239), dan `dto.ts` (177). File-file tersebut mengelompokkan domain, validasi, dan metadata Swagger. Format error database berulang, sementara DTO update sudah diturunkan dengan `PartialType`. | Sederhanakan alur `DatabaseFilter.catch` dengan tabel pemetaan di luar method dan satu jalur respons. Tinjau cabang pengecekan kelas serta pemisahan kegagalan jaringan dari status provider di `AiService.draft`. Pertahankan transaksi, pengecekan role/kepemilikan, aturan null pada DTO, metadata Swagger, dan status HTTP. Gabungkan file backend hanya bila ada duplikasi nyata. |

## Perkiraan

| Metrik | Baseline aktual | Perkiraan setelah refactor |
| --- | ---: | ---: |
| File frontend runtime | 30 | 25 |
| File backend runtime | 8 | 8 |
| **Total file runtime** | **38** | **33** |
| Cakupan pembagian COTS 2 | 46 | 41 |
| Baris kode runtime nonkosong | 2.750 | Sekitar 2.450–2.565 |
| Penurunan baris nonkosong | — | Sekitar 185–300 baris atau 7–11% |
| Dependency langsung | 35 | 35 sebagai perkiraan dasar |

Perkiraan baris mencakup 140–210 CSS, 35–65 frontend selain CSS, dan 10–25 backend. Hasil aktual baru dapat dihitung setelah refactor. Sasaran pengurangan 20–35% belum terlihat wajar pada ruang perubahan ini tanpa mengurangi fitur, pengujian, atau dokumentasi kontrak API.

## Risiko dan verifikasi

- **Visual.** Urutan CSS kini menentukan ukuran tabel dan bentuk layout mobile. Contohnya, untuk layar ≤600 px, aturan `min-width: 600px` yang muncul belakangan mengungguli `min-width: 720px`. Bandingkan tangkapan Playwright sebelum/sesudah pada desktop dan mobile, termasuk dekat batas 600, 680, 760, 850, dan 950 px. Periksa fokus keyboard, badge, dan overflow tabel.
- **Form dan sesi.** Verifikasi konfirmasi hapus, pesan setelah simpan, logout, login tiga role, penolakan akses di luar role, dan pemulihan sesi saat refresh.
- **Akses akademik.** Jalankan kembali Jest dan uji browser terhadap PostgreSQL terisolasi untuk kelas/pengguna, berita, tugas, pengumpulan, penilaian, absensi, dan nilai Murid. Jaga cakupan kelas dan perilaku konflik. Gunakan Groq tanpa key dan mock untuk tes terkait.
- **Pemulihan.** Sebelum edit pertama, buat snapshot di luar folder pengumpulan yang memuat file tracked dan untracked terkait serta catatan status dan perubahan working tree. Simpan ZIP lama dengan checksum yang sama. Buat ZIP **EduConnect-COTS-2-Simplified.zip** hanya setelah versi baru lulus verifikasi, termasuk pengecekan dari ekstraksi bersih.

## Simulasi pembagian setelah perubahan yang diusulkan

Simulasi memakai cakupan pembagian COTS 2 sebanyak 41 file. Setiap anggota tetap mendapat frontend dan backend. Ini tanggung jawab yang diusulkan; catatan kontribusi aktual tetap perlu konfirmasi kelompok. [Baseline pembagian dan catatan UTS](PEMBAGIAN-FILE-COTS-2.md).

| Anggota | File frontend | File backend | Total |
| --- | --- | --- | ---: |
| Shidiq Bachtiar | `src/App.jsx`, `src/pages/Login.jsx`, `src/services/api.js`, `src/components/Sidebar.jsx` | `backend/src/auth.ts`, `backend/src/app.ts`, `backend/src/main.ts` | 7 |
| Khaydir | `src/pages/ManageNews.jsx`, `src/pages/StudentNews.jsx`, `src/components/NewsCard.jsx`, `src/components/PageHeading.jsx`, `src/services/useData.js` | `backend/src/school.ts`, `backend/src/dto.ts` | 7 |
| Harsya | `src/pages/Dashboard.jsx`, `src/pages/ManageTasks.jsx`, `src/components/TasksWorkspace.jsx`, `src/pages/RoleWorkspace.jsx`, `src/data/mockData.js` | `backend/prisma/schema.prisma`, `backend/prisma/seed.mjs` | 7 |
| Arya | `src/pages/TeacherTasks.jsx`, `src/pages/TeacherSubmissions.jsx`, `vite.config.js`, `index.html` | `backend/src/academics.ts`, `backend/src/ai.ts`, `backend/test/ai.spec.ts` | 7 |
| Nasywa | `src/pages/TeacherAttendance.jsx`, `src/pages/ManageUsers.jsx`, `src/components/RemoteStatus.jsx`, `eslint.config.js` | `backend/prisma.config.ts`, `backend/test/api.e2e.spec.ts`, `backend/test/frontend.spec.ts` | 7 |
| Hizzaz | `src/pages/StudentTasks.jsx`, `src/pages/StudentGrades.jsx`, `src/services/format.js`, `src/index.css`, `src/main.jsx` | `backend/src/database.ts` | 6 |

CSS global tetap diberi satu penanggung jawab dan menjadi porsi terbesar pada cakupan Hizzaz. Penghitungan sebaran baris per anggota dan perubahan PDF dilakukan setelah refactoring disetujui, menghasilkan source yang stabil, serta kontribusi aktual dikonfirmasi.
