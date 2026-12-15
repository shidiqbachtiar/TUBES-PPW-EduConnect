# Pengukuran performa lokal

Chrome Chromium memuat halaman login dari build production Vite sebanyak tiga kali per versi. Viewport 1280 × 900, skala 1, cache HTTP dinonaktifkan melalui Chrome DevTools Protocol, tanpa simulasi jaringan/CPU. FCP dan LCP berasal dari Performance API, CLS dari entri layout shift, dan pengamatan long task berlangsung sampai sekitar 1,25 detik sesudah heading tersedia.

| Metrik | Baseline UTS | Build akhir UAS |
| --- | ---: | ---: |
| FCP median | 228 ms | 188 ms |
| LCP median | 228 ms | 188 ms |
| CLS median | 0,00024 | 0,00010 |
| Long task teramati | 0 | 0 |
| JS awal gzip | 60,47 kB | 63,48 kB |

FCP/LCP bervariasi dari 184–588 ms pada baseline dan 188–648 ms pada build akhir. Tiga sampel lokal belum cukup untuk menyimpulkan peningkatan yang konsisten. Trace Chrome DevTools baseline terpisah mengukur LCP 486 ms dan CLS 0,00. Insight utama adalah waktu render HTML/CSS dan pemuatan kode sebelum login. [Sampel mentah](../screenshots/uas/performa-sampel.json).

Bundle login akhir membawa React Router yang ditingkatkan dan kode autentikasi. Untuk mengisolasi dampak pemisahan halaman, build pembanding mengubah impor lazy menjadi impor statis pada kode dan dependency UAS yang sama. JS awal turun dari 213,73 kB menjadi 191,81 kB (sekitar 10,3%). Ukuran gzip turun dari 68,06 kB menjadi 63,48 kB (sekitar 6,7%). CSS akhir 9,93 kB atau 2,71 kB gzip. Halaman baru diambil setelah navigasi. Query Prisma mengambil kolom profil yang diperlukan dan memakai indeks sesuai kelas atau tanggal.

Lighthouse CLI gagal terhubung ke browser Chrome lokal melalui WebSocket. Skor Lighthouse dan TBT tidak terukur. [Login baseline](../screenshots/uas/performa-baseline-login.png) dan [login akhir](../screenshots/uas/performa-final-login.png) menunjukkan halaman yang diukur. Gambar baseline dipotong sebelum petunjuk kredensial demo.
