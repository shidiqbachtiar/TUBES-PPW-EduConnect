# Usulan final pembagian file EduConnect Simplified - COTS 2

Squad Zero - SE-48-04 - 14 Desember 2026. Usulan berikut memakai source yang sudah disederhanakan. Setiap file memiliki satu penanggung jawab. Kontribusi historis mengikuti Lembar Tugas Besar I. Atribusi versi terbaru, pembagian kelompok, serta nama lengkap dan NIM lima anggota masih menunggu konfirmasi.

## Rekapitulasi

| Anggota | Frontend | Backend | Total | Baris nonkosong | Baris di luar CSS global |
| --- | ---: | ---: | ---: | ---: | ---: |
| Shidiq Bachtiar | 4 | 3 | 7 | 436 | 436 |
| Khaydir | 5 | 2 | 7 | 516 | 516 |
| Harsya | 5 | 2 | 7 | 423 | 423 |
| Arya | 4 | 3 | 7 | 453 | 453 |
| Nasywa | 4 | 3 | 7 | 456 | 456 |
| Hizzaz | 5 | 1 | 6 | 718 | 131 |
| **Total** | **27** | **14** | **41** | **3002** | **2415** |

Cakupan ini memasukkan konfigurasi kode, seed, skema, dan tes. Source runtime berjumlah 33 file. Selisih jumlah file per anggota satu. CSS global berisi 587 baris nonkosong dan tetap dimiliki satu anggota. Baris nonkosong mencakup komentar dan markup.

## Daftar file dan draf PDF

### Shidiq Bachtiar

Login, logout, pemulihan sesi, dan routing tiga peran.

**File tercatat pada UTS** `src/App.jsx`, `src/main.jsx`, `src/store.js`, `README.md`.

**Frontend - 4 file**

| Nomor | Nama file | Path file |
| --- | --- | --- |
| 1 | `App.jsx` | `src/App.jsx` |
| 2 | `Login.jsx` | `src/pages/Login.jsx` |
| 3 | `api.js` | `src/services/api.js` |
| 4 | `Sidebar.jsx` | `src/components/Sidebar.jsx` |

**Backend - 3 file**

| Nomor | Nama file | Path file |
| --- | --- | --- |
| 1 | `auth.ts` | `backend/src/auth.ts` |
| 2 | `app.ts` | `backend/src/app.ts` |
| 3 | `main.ts` | `backend/src/main.ts` |

**Total 7 file.** [Draf PDF](KONTRIBUSI-INDIVIDU-103022400044.pdf).

### Khaydir

Manajemen Berita Admin dan Berita Sekolah Murid.

**File tercatat pada UTS** `src/pages/ManageUsers.jsx`, `src/pages/ManageNews.jsx`.

**Frontend - 5 file**

| Nomor | Nama file | Path file |
| --- | --- | --- |
| 1 | `ManageNews.jsx` | `src/pages/ManageNews.jsx` |
| 2 | `StudentNews.jsx` | `src/pages/StudentNews.jsx` |
| 3 | `NewsCard.jsx` | `src/components/NewsCard.jsx` |
| 4 | `PageHeading.jsx` | `src/components/PageHeading.jsx` |
| 5 | `useData.js` | `src/services/useData.js` |

**Backend - 2 file**

| Nomor | Nama file | Path file |
| --- | --- | --- |
| 1 | `school.ts` | `backend/src/school.ts` |
| 2 | `dto.ts` | `backend/src/dto.ts` |

**Total 7 file.** [Draf PDF](KONTRIBUSI-INDIVIDU-KHAYDIR.pdf).

### Harsya

Dashboard Admin, Manajemen Tugas, dan seed.

**File tercatat pada UTS** `src/pages/Dashboard.jsx`, `src/pages/ManageTasks.jsx`.

**Frontend - 5 file**

| Nomor | Nama file | Path file |
| --- | --- | --- |
| 1 | `Dashboard.jsx` | `src/pages/Dashboard.jsx` |
| 2 | `ManageTasks.jsx` | `src/pages/ManageTasks.jsx` |
| 3 | `TasksWorkspace.jsx` | `src/components/TasksWorkspace.jsx` |
| 4 | `RoleWorkspace.jsx` | `src/pages/RoleWorkspace.jsx` |
| 5 | `mockData.js` | `src/data/mockData.js` |

**Backend - 2 file**

| Nomor | Nama file | Path file |
| --- | --- | --- |
| 1 | `schema.prisma` | `backend/prisma/schema.prisma` |
| 2 | `seed.mjs` | `backend/prisma/seed.mjs` |

**Total 7 file.** [Draf PDF](KONTRIBUSI-INDIVIDU-HARSYA.pdf).

### Arya

Tugas Guru, pengumpulan, penilaian, dan draf AI opsional.

**File tercatat pada UTS** `src/pages/TeacherTasks.jsx`, `src/pages/TeacherSubmissions.jsx`.

**Frontend - 4 file**

| Nomor | Nama file | Path file |
| --- | --- | --- |
| 1 | `TeacherTasks.jsx` | `src/pages/TeacherTasks.jsx` |
| 2 | `TeacherSubmissions.jsx` | `src/pages/TeacherSubmissions.jsx` |
| 3 | `vite.config.js` | `vite.config.js` |
| 4 | `index.html` | `index.html` |

**Backend - 3 file**

| Nomor | Nama file | Path file |
| --- | --- | --- |
| 1 | `academics.ts` | `backend/src/academics.ts` |
| 2 | `ai.ts` | `backend/src/ai.ts` |
| 3 | `ai.spec.ts` | `backend/test/ai.spec.ts` |

**Total 7 file.** [Draf PDF](KONTRIBUSI-INDIVIDU-ARYA.pdf).

### Nasywa

Absensi Guru, pengguna, kelas, dan tes integrasi.

**File tercatat pada UTS** `src/pages/TeacherAttendance.jsx`.

**Frontend - 4 file**

| Nomor | Nama file | Path file |
| --- | --- | --- |
| 1 | `TeacherAttendance.jsx` | `src/pages/TeacherAttendance.jsx` |
| 2 | `ManageUsers.jsx` | `src/pages/ManageUsers.jsx` |
| 3 | `RemoteStatus.jsx` | `src/components/RemoteStatus.jsx` |
| 4 | `eslint.config.js` | `eslint.config.js` |

**Backend - 3 file**

| Nomor | Nama file | Path file |
| --- | --- | --- |
| 1 | `prisma.config.ts` | `backend/prisma.config.ts` |
| 2 | `api.e2e.spec.ts` | `backend/test/api.e2e.spec.ts` |
| 3 | `frontend.spec.ts` | `backend/test/frontend.spec.ts` |

**Total 7 file.** [Draf PDF](KONTRIBUSI-INDIVIDU-NASYWA.pdf).

### Hizzaz

Tugas dan nilai Murid, CSS bersama, dan penanganan error database.

**File tercatat pada UTS** `src/pages/StudentTasks.jsx`, `src/pages/StudentGrades.jsx`, `src/pages/StudentNews.jsx`.

**Frontend - 5 file**

| Nomor | Nama file | Path file |
| --- | --- | --- |
| 1 | `StudentTasks.jsx` | `src/pages/StudentTasks.jsx` |
| 2 | `StudentGrades.jsx` | `src/pages/StudentGrades.jsx` |
| 3 | `format.js` | `src/services/format.js` |
| 4 | `index.css` | `src/index.css` |
| 5 | `main.jsx` | `src/main.jsx` |

**Backend - 1 file**

| Nomor | Nama file | Path file |
| --- | --- | --- |
| 1 | `database.ts` | `backend/src/database.ts` |

**Total 6 file.** [Draf PDF](KONTRIBUSI-INDIVIDU-HIZZAZ.pdf).
