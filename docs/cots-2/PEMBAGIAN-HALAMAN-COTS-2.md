# Usulan pembagian ulang halaman COTS 2

Squad Zero · EduConnect · SE-48-04. Pembagian baru ini untuk latihan dan persiapan pengisian kode. Kontribusi historis mengikuti lembar tugas UTS. Konfirmasi kelompok diperlukan sebelum usulan dipakai sebagai pembagian resmi dan sebelum PDF individu menyatakan pekerjaan yang telah dilakukan.

Untuk meninjau draf kontribusi individu per file, gunakan [usulan pembagian file terbaru](PEMBAGIAN-FILE-COTS-2.md). Peta halaman ini tetap menjadi acuan latihan.

## Perbandingan halaman dan cakupan

| Anggota | UTS · tercatat di lembar tugas | COTS 2 · usulan |
| --- | --- | --- |
| Shidiq Bachtiar (103022400044) | Integrator lintas halaman. Routing, store bersama, review, pengujian integrasi, dan README | Masuk (`/`), logout, pemulihan sesi, proteksi rute, dan navigasi tiga role |
| Khaydir | Manajemen pengguna dan berita Admin | Manajemen Berita (`/news`) dan Berita Sekolah Murid (`/murid/berita`) |
| Harsya | Dashboard Admin dan manajemen tugas Admin | Dashboard Admin (`/dashboard`) dan Manajemen Tugas (`/tasks`) |
| Arya | Tugas Guru, pengumpulan, dan penilaian | Tugas & Materi Guru (`/guru`) serta Pengumpulan & Penilaian (`/guru/pengumpulan`) |
| Nasywa | Absensi Guru | Absensi Kelas Guru (`/guru/absensi`) dan Manajemen Pengguna/Kelas Admin (`/users`) |
| Hizzaz | Tugas, nilai, dan berita Murid | Tugas Saya (`/murid`) dan Nilai Saya (`/murid/nilai`) |

## Peta file dan endpoint EduConnect saat ini

Backend dan endpoint berikut adalah referensi untuk latihan pada tiap cakupan. Daftar ini memetakan penggunaan kode bersama dan belum menjadi atribusi pengerjaan backend.

| Anggota dan halaman | Frontend | Backend | Endpoint yang dipakai halaman |
| --- | --- | --- | --- |
| **Shidiq** · Masuk, logout, dan routing | `src/pages/Login.jsx`, `src/App.jsx`, `src/services/api.js`, `src/components/Sidebar.jsx` | `backend/src/auth.ts`, `backend/src/dto.ts`, `backend/src/app.ts`, `backend/src/database.ts`, `backend/prisma/schema.prisma` | `POST /api/auth/login` dan `GET /api/auth/me`. Logout menghapus sesi browser. |
| **Khaydir** · Berita Admin dan Murid | `src/pages/ManageNews.jsx`, `src/pages/StudentNews.jsx`, `src/components/NewsCard.jsx` | `backend/src/school.ts`, `backend/src/dto.ts` | `GET /api/news` untuk kedua halaman. Admin juga memakai `POST /api/news` dan `PATCH` atau `DELETE /api/news/:id`. |
| **Harsya** · Dashboard Admin dan Manajemen Tugas | `src/pages/Dashboard.jsx`, `src/pages/ManageTasks.jsx`, `src/components/TasksWorkspace.jsx` | `backend/src/academics.ts`, `backend/src/school.ts`, `backend/src/dto.ts` | Dashboard membaca `GET /api/news`, `GET /api/tasks`, dan `GET /api/users`. Manajemen Tugas membaca `GET /api/tasks` dan `GET /api/classes`, membuat lewat `POST /api/tasks`, serta mengubah atau menghapus lewat `PATCH` atau `DELETE /api/tasks/:id`. |
| **Arya** · Tugas Guru dan penilaian | `src/pages/TeacherTasks.jsx`, `src/pages/TeacherSubmissions.jsx`, `src/components/TasksWorkspace.jsx` | `backend/src/academics.ts`, `backend/src/school.ts`, `backend/src/dto.ts`, `backend/src/ai.ts` | `GET /api/tasks`, `GET /api/classes`, `GET /api/news`, `GET /api/submissions`, `POST /api/tasks`, `PATCH` atau `DELETE /api/tasks/:id`, dan `PATCH /api/submissions/:id/grade`. `POST /api/ai/task-draft` terkait tombol draf opsional. |
| **Nasywa** · Absensi dan pengguna/kelas | `src/pages/TeacherAttendance.jsx`, `src/pages/ManageUsers.jsx` | `backend/src/academics.ts`, `backend/src/school.ts`, `backend/src/dto.ts` | Absensi memakai `GET /api/classes`, `GET /api/users`, `GET /api/attendance?classId=…&date=…`, dan `PUT /api/attendance/:studentId`. Manajemen Pengguna/Kelas memakai `GET` dan `POST` pada `/api/users` dan `/api/classes`, serta `PATCH` dan `DELETE` pada `/api/users/:id` dan `/api/classes/:id`. |
| **Hizzaz** · Tugas dan nilai Murid | `src/pages/StudentTasks.jsx`, `src/pages/StudentGrades.jsx` | `backend/src/academics.ts`, `backend/src/dto.ts` | `GET /api/tasks`, `GET /api/submissions`, dan `POST /api/submissions`. Nilai Saya membaca nilai dari pengumpulan milik Murid. |

Pembagian ulang menyatukan alur berita pada Khaydir dan alur roster kelas dengan absensi pada Nasywa. Pembagian verifikasi silang dapat mengikuti alur Admin → Guru → Murid. Nama lengkap dan NIM lima anggota, pekerjaan individual setelah UTS, serta plotting resmi masih perlu dikonfirmasi. Plotting resmi menentukan pembagian ujian bila berbeda dari usulan ini.
