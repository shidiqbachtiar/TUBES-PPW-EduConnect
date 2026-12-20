# Desain database EduConnect

Skema aktif dan dua migrasi berada di [backend/prisma](../../backend/prisma/). [Diagram ERD](ERD.md) menggambarkan keenam model aktual. Role dan status absensi adalah enum. Nilai merupakan kolom nullable pada pengumpulan. Nilai 0 sah dan berbeda dari nilai yang belum diberikan.

| Model | Integritas dan pola akses |
| --- | --- |
| User | UUID, username unik, indeks `(classId, role)`, hash bcrypt. |
| Class | UUID, nama kelas unik, indeks `teacherId`; satu Guru dapat menangani beberapa kelas. |
| News | UUID, indeks tanggal pembuatan untuk urutan publikasi. |
| Task | UUID, indeks `(classId, dueDate)` dan `authorId`. Kelas boleh kosong untuk tugas semua kelas oleh Admin. |
| Submission | UUID, pasangan tugas dan murid unik. Kelas saat pengumpulan dipertahankan untuk riwayat. Indeks kelas/waktu dan murid/waktu. |
| Attendance | UUID, kombinasi murid, kelas, dan tanggal unik. Indeks kelas/tanggal mendukung rekap harian. |

Migrasi kedua mengubah aturan referensial untuk mempertahankan data akademik. Penghapusan data yang masih dirujuk dipetakan menjadi HTTP 409. Referensi Guru kelas dan pembuat tugas boleh dilepas saat pengguna dihapus. Gunakan koneksi lokal untuk pengembangan, basis data baru berakhiran `_test` untuk Jest, dan koneksi TLS Neon khusus EduConnect untuk produksi. Jalankan seed demo hanya di PostgreSQL lokal. [Panduan deploy](DEPLOYMENT-GUIDE.md)
