# Bukti EduConnect UAS

Semua gambar diambil dari aplikasi lokal dengan data demo. Playwright menjalankan alur Admin → Guru → Murid → Guru → Murid. Draf AI menggunakan respons mock untuk pengujian browser. Endpoint simpan tugas, nilai, absensi, dan berita mengakses PostgreSQL development.

| Bukti | Isi |
| --- | --- |
| [01](01-login.png) | Form login |
| [02](02-dashboard-admin.png), [03](03-manajemen-pengguna.png) | Ringkasan Admin, pengguna dan penugasan kelas |
| [04](04-manajemen-berita.png), [05](05-manajemen-tugas.png) | Publikasi berita dan pengelolaan tugas Admin |
| [06](06-dashboard-guru.png), [07](07-draf-ai-mock.png), [08](08-draf-disimpan.png) | Ringkasan Guru, draf AI mock, dan hasil penyimpanan setelah perubahan judul |
| [09](09-dashboard-murid-pengumpulan.png), [10](10-berita-murid.png) | Pengumpulan berhasil dan berita Admin terlihat oleh Murid |
| [11](11-penilaian.png), [12](12-absensi.png) | Penyimpanan nilai dan absensi yang bertahan setelah reload |
| [13](13-nilai-murid.png), [14](14-mobile-refresh.png) | Nilai pribadi dan refresh langsung rute mobile 390 px |
| [15](15-swagger.png) | Swagger/OpenAPI lokal |
| [16](16-health-postgresql.png), [17](17-api-401.png) | Health PostgreSQL dan API tanpa token |
| [18](18-api-403.png), [19](19-api-400.png) | Akses akun Admin dari sesi Murid dan penolakan DTO absensi |
| [Baseline](performa-baseline-login.png), [akhir](performa-final-login.png), [data](performa-sampel.json) | Halaman login yang diukur dan data performance mentah |
| [20](20-hasil-jest.png), [log Jest](hasil-jest.txt) | Output akhir pengujian unit dan integrasi |

Screenshot Groq asli dan layanan produksi menunggu konfigurasi dan verifikasi.
