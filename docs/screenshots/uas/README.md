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

Bagian awal ini mendokumentasikan pengujian lokal historis. Bukti Groq asli ada di bagian bawah. Screenshot layanan produksi menunggu rilis.

## Verifikasi ulang 20 Desember 2026

Bukti berikut diambil dari build lokal dengan data seed dan data uji. Judul bernomor acak pada tugas adalah penanda data uji Playwright. Pengujian provider asli masih menunggu konfigurasi. [Laporan QA](../../uas/HASIL-PENGUJIAN.md)

| Bukti | Isi |
| --- | --- |
| [01](verifikasi-2026-12-20/01-login.png), [02](verifikasi-2026-12-20/02-admin.png), [03](verifikasi-2026-12-20/03-akun-dan-kelas.png) | Login, dashboard Admin, dan pengelolaan akun/kelas |
| [04](verifikasi-2026-12-20/04-berita-admin.png), [05](verifikasi-2026-12-20/05-tugas-admin.png) | Berita dan tugas oleh Admin |
| [06](verifikasi-2026-12-20/06-ai-tanpa-key.png), [07](verifikasi-2026-12-20/07-draf-ai-fixture.png), [08](verifikasi-2026-12-20/08-tugas-guru.png) | UI saat key kosong, respons draf fixture, dan tugas Guru tersimpan |
| [09](verifikasi-2026-12-20/09-murid.png), [10](verifikasi-2026-12-20/10-penilaian.png), [11](verifikasi-2026-12-20/11-absensi.png) | Murid, penilaian dan absensi |
| [12](verifikasi-2026-12-20/12-nilai-mobile-refresh.png), [13](verifikasi-2026-12-20/13-tugas-tablet.png) | Refresh nilai pada 390 px dan daftar tugas pada 768 px |
| [14](verifikasi-2026-12-20/14-swagger.png), [15](verifikasi-2026-12-20/15-health.png), [16](verifikasi-2026-12-20/16-api-401.png) | Swagger, health PostgreSQL lokal, dan penolakan API tanpa token |

## Bukti Groq asli

- [Draf asli dari Groq](verifikasi-2026-12-20/groq/01-draf-groq-asli.png)
- [Judul revisi Guru setelah penyimpanan](verifikasi-2026-12-20/groq/02-draf-diedit-dan-tersimpan.png)

Keduanya menunjukkan aplikasi lokal dan data sintetis. Pembuatan draf mempertahankan jumlah tugas di PostgreSQL. Simpan setelah revisi menambah satu baris. [Detail verifikasi](../../uas/INTEGRASI-LLM.md)
