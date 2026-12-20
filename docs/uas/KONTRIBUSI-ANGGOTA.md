# Kontribusi yang dapat diverifikasi

Kelompok Squad Zero, kelas SE-48-04. Sumber identitas adalah lembar tugas EduConnect, lembar peer review, dan identitas yang diberikan Shidiq. Dokumen UTS mencantumkan lima anggota lain dengan nama singkat. Konfirmasi nama lengkap dan NIM sebelum laporan final.

| Anggota | NIM | Kontribusi UTS tercatat | Kontribusi UAS dan commit terkait |
| --- | --- | --- | --- |
| Shidiq Bachtiar | 103022400044 | Ketua, routing, store, review, integrasi, README | Menunggu konfirmasi kontribusi dan commit UAS |
| Khaydir | Perlu konfirmasi | Manajemen pengguna dan berita | Menunggu konfirmasi kontribusi dan commit UAS |
| Harsya | Perlu konfirmasi | Dashboard Admin dan manajemen tugas | Menunggu konfirmasi kontribusi dan commit UAS |
| Arya | Perlu konfirmasi | Tugas Guru, pengumpulan, dan penilaian | Menunggu konfirmasi kontribusi dan commit UAS |
| Nasywa | Perlu konfirmasi | Absensi Guru | Menunggu konfirmasi kontribusi dan commit UAS |
| Hizzaz | Perlu konfirmasi | Tugas, nilai, dan berita Murid | Menunggu konfirmasi kontribusi dan commit UAS |

Implementasi yang ada di working tree belum memiliki atribusi commit per anggota. Gunakan [usulan pembagian tugas](PEMBAGIAN-TUGAS.md) untuk menyepakati pekerjaan lanjutan lalu tambahkan bukti commit dan hasil modul masing-masing.

## Bukti Git dan rencana tindak lanjut

Histori ref lokal menunjukkan author Shidiq untuk `7d74e9d`, `f1a5b6d`, dan `1e4ca53`. Commit `1e4ca53` mengintegrasikan snapshot COTS 2. Riwayat ini tidak menetapkan perubahan per fitur untuk anggota lainnya. GitHub CLI mengembalikan 401 sehingga bukti PR/penggabungan remote belum diperiksa. Baris di bawah menggunakan pembagian COTS 2 untuk memandu pekerjaan lanjutan, dengan status individu **Not Verified** sampai pemilik menunjukkan kontribusi aktual.

| Anggota | Tanggung jawab yang diusulkan | Frontend | Backend dan endpoint | Bukti uji yang perlu ditautkan | Commit yang terlihat |
| --- | --- | --- | --- | --- | --- |
| Shidiq | Sesi, akses, integrasi rilis | `App.jsx`, `Login.jsx` | `auth.ts`, `app.ts`, `/auth/login`, `/auth/me` | Login, masa berlaku token, CORS | `1e4ca53` snapshot, atribusi fitur UAS menunggu |
| Khaydir | Berita dan validasi | `ManageNews.jsx`, `StudentNews.jsx` | `school.ts`, `dto.ts`, `/news` | CRUD berita, DTO, akses role | Belum terverifikasi |
| Harsya | Dashboard dan tugas Admin | `Dashboard.jsx`, `ManageTasks.jsx` | `academics.ts`, `/tasks` | CRUD tugas, performa pembukaan dashboard | Belum terverifikasi |
| Arya | Tugas Guru dan AI | `TeacherTasks.jsx`, `TasksWorkspace.jsx` | `ai.ts`, `academics.ts`, `/ai/task-draft`, `/tasks` | Respons AI, error provider, kelas Guru | Belum terverifikasi |
| Nasywa | Kelas dan absensi | `ManageUsers.jsx`, `TeacherAttendance.jsx` | `school.ts`, `academics.ts`, `/classes`, `/attendance` | CRUD kelas, absensi persisten, role | Belum terverifikasi |
| Hizzaz | Pengumpulan dan nilai | `StudentTasks.jsx`, `StudentGrades.jsx`, `TeacherSubmissions.jsx` | `academics.ts`, `/submissions`, `/submissions/{id}/grade` | Duplikat, nilai nol dan isolasi antar murid | Belum terverifikasi |

Setiap anggota dapat menyiapkan pengujian pada modul yang disepakati, menelusuri satu permintaan dari frontend sampai Prisma, dan melampirkan bukti pengujian, keamanan, optimasi, rilis atau AI yang benar-benar dikerjakan. Kategori individu mengikuti rubrik resmi, tanpa menyimpulkan nilai dari jumlah file.

## Verifikasi individu pada finalisasi lokal

Kelas kelompok **SE-48-04** tercatat pada lembar tugas dan pembagian COTS 2. Tabel membedakan tanggung jawab frontend UTS yang terdokumentasi dari hasil verifikasi aplikasi terbaru. Hasil pengujian aplikasi tidak menetapkan siapa yang mengerjakan setiap modul UAS. **BV** berarti belum terverifikasi pada penilaian individu.

| Anggota | NIM / kelas | Frontend terdokumentasi | Backend UAS | Testing | Security | Optimasi | LLM | Deployment | Bukti Git | Ketentuan individu yang masih terbuka |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Shidiq Bachtiar | 103022400044 / SE-48-04 | UTS: routing, store, integrasi | BV per fitur | BV | BV | BV | BV | BV | Author pada `7d74e9d`, `f1a5b6d`, `1e4ca53`. Commit terakhir snapshot integrasi COTS 2. | Atribusi perubahan UAS per kategori dan bukti rilis. |
| Khaydir | BV / SE-48-04 | UTS: akun dan berita Admin | BV | BV | BV | BV | BV | BV | BV | REST, Prisma, DTO, error handling, tes, security, optimasi, LLM dan rilis perlu bukti yang dapat dirunut. |
| Harsya | BV / SE-48-04 | UTS: dashboard dan tugas Admin | BV | BV | BV | BV | BV | BV | BV | Sama; konfirmasi atribusi frontend UAS dan identitas lengkap. |
| Arya | BV / SE-48-04 | UTS: tugas, pengumpulan dan nilai Guru | BV | BV | BV | BV | BV | BV | BV | Sama; konfirmasi atribusi frontend UAS dan identitas lengkap. |
| Nasywa | BV / SE-48-04 | UTS: absensi Guru | BV | BV | BV | BV | BV | BV | BV | Sama; konfirmasi atribusi frontend UAS dan identitas lengkap. |
| Hizzaz | BV / SE-48-04 | UTS: tugas, nilai dan berita Murid | BV | BV | BV | BV | BV | BV | BV | Sama; konfirmasi atribusi frontend UAS dan identitas lengkap. |

Usulan pekerjaan berikut mengikuti pembagian sebelumnya dan hanya menjadi bukti setelah dikerjakan serta dicatat oleh anggota.

| Anggota | Kandidat pekerjaan dan bukti |
| --- | --- |
| Shidiq | Validasi release candidate, bukti Git per perubahan dan verifikasi CORS/health saat rilis. |
| Khaydir | Uji regresi CRUD akun atau berita, validasi DTO dan error 400/409. |
| Harsya | Uji penyimpanan tugas Admin, ukur pemuatan dashboard dengan metode yang dapat diulang. |
| Arya | Evaluasi draf Groq, kasus validasi dan penyimpanan setelah konfirmasi Guru. |
| Nasywa | Uji akses lintas kelas dan persistensi absensi setelah refresh. |
| Hizzaz | Uji pengumpulan ganda dan isolasi nilai Murid, termasuk tampilan mobile. |

Setiap anggota perlu menautkan commit atau PR miliknya, menjelaskan frontend dan endpoint terkait, serta menyertakan bukti kategori individu yang diminta dosen. Autentikasi GitHub saat audit mengembalikan HTTP 401, sehingga bukti PR dan author remote belum dapat dicocokkan. Konfirmasi nama lengkap dan NIM Khaydir, Harsya, Arya, Nasywa, dan Hizzaz.

## Bukti baru dari `origin/main`

Ref publik `origin/main` berhasil diambil dan menunjukkan commit perubahan halaman yang sebelumnya tidak terlihat dari ref lokal. Nama berikut adalah nilai author commit. Hubungan alias dengan nama resmi, NIM, serta bukti individual di backend, testing, security, optimasi, LLM, dan deployment tetap memerlukan konfirmasi anggota.

| Area perubahan frontend di main | Author Git | Commit non-merge yang terverifikasi |
| --- | --- | --- |
| Berita dan akun Admin | Khaydir Murteza | `e37f459`, `1737b10` |
| Tugas Admin | harsyaaa036 | `2e07f95` |
| Tugas dan pengumpulan Guru | Ryamlna | `0dd3dd7` |
| Absensi Guru | azaa-x | `cd126e1`, `74fa9d2` |
| Tugas, nilai dan berita Murid | hizzaznazhara | `5977249`, `d866505`, `d74951b`, `9607bbe` |

Bukti di atas per halaman berasal dari file yang diubah masing-masing commit. Gunakan bukti tersebut saat merekonsiliasi perubahan kedua cabang. Penilaian individu memerlukan atribusi UAS yang lebih lengkap daripada daftar commit frontend ini.

## Rekonsiliasi perubahan anggota dengan API

Simulasi awal dan merge lokal menemukan sembilan konflik pada halaman Admin, Guru, dan Murid. Semua commit `origin/main` dipertahankan sebagai induk merge. Berikut perilaku yang direkonsiliasi, berdasarkan perubahan halaman yang terverifikasi dan operasi aplikasi yang tersedia setelah resolusi.

| Bukti author Git | Modul dalam konflik | Hasil rekonsiliasi |
| --- | --- | --- |
| Khaydir Murteza · `e37f459`, `1737b10` | `ManageNews`, `ManageUsers` | Form tambah/ubah/batal, pencarian dan pengecekan username, serta konfirmasi hapus dipertahankan lewat API. Konfirmasi berita menyebut judul. Form edit tidak memuat kembali password lama. |
| harsyaaa036 · `2e07f95` | `ManageTasks` | Form dan tabel tugas Admin tetap berfungsi melalui `TasksWorkspace`, termasuk operasi kelas, CRUD, dan tampilan per cakupan kelas. |
| Ryamlna · `0dd3dd7` | `TeacherTasks`, `TeacherSubmissions` | Ringkasan, daftar tugas, berita, penilaian dengan tombol simpan, dan petunjuk pengumpulan dipertahankan. API memeriksa cakupan kelas dan mendukung draf Groq khusus Guru. |
| azaa-x · `cd126e1`, `74fa9d2` | `TeacherAttendance` | Tanggal, roster kelas, dan pilihan status absensi tetap tersedia. Pesan sukses mengikuti operasi yang benar-benar disimpan oleh API. |
| hizzaznazhara · `5977249`, `d866505`, `d74951b`, `9607bbe` | `StudentTasks`, `StudentGrades`, `StudentNews` | Daftar tugas, status terkirim, nilai pribadi, tanggal pengumpulan dan berita tetap tersedia. Isolasi data kelas dan kepemilikan dilakukan backend. |

Alias Git tersebut belum menetapkan identitas akademik atau penanggung jawab kategori individu. Nama/NIM dan atribusi backend, testing, security, optimasi, LLM, serta deployment masih menunggu konfirmasi. Commit verifikasi lokal tidak mengubah author commit anggota.
