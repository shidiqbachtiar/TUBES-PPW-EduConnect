# Optimasi performa EduConnect

Build lokal 20 Desember 2026 memakai Node.js 24.24.0 dan Vite 6.4.6. Dengan URL HTTPS contoh, 60 modul diproses. Artefak awal JavaScript sebesar 191,77 kB (63,48 kB gzip) dan CSS 7,80 kB (2,34 kB gzip). Chunk terpisah untuk setiap area operasional menjaga kode halaman keluar dari pemuatan awal. Chunk komponen tugas yang memuat konteks AI berukuran 4,88 kB (1,84 kB gzip).

[Pengukuran historis](PERFORMA.md) memiliki baseline, perbandingan impor statis/lazy, serta median LCP/FCP. Angka historis memakai kode dan lingkungan sebelumnya. Performa produksi, cold start Render dan Lighthouse perlu diukur dari URL rilis. Query PostgreSQL memfilter berdasarkan role/kelas dengan indeks yang sesuai, dan proyeksi akun mengecualikan data autentikasi. Pengukuran kueri dan profiling React pada volume produksi belum dilakukan.

## Dampak menghapus permintaan font eksternal

Satu sampel kontrol pada build yang masih memakai CSS Google Fonts mencatat `DOMContentLoaded` 15.436 ms. Permintaan stylesheet font tercatat 15.341 ms di lingkungan ini. Angka tersebut mengukur kondisi koneksi pengujian, dengan satu sampel kontrol saja.

Inter Latin disimpan sebagai WOFF2 variabel 48,37 kB dari Fontsource 5.3.2. Browser memuatnya dari origin aplikasi dengan `font-display: swap`. Lisensi SIL OFL disertakan. [Fontsource Inter](https://fontsource.org/fonts/inter) · [Lisensi](../../public/fonts/Inter-OFL.txt)

| Navigasi login setelah perubahan | DOMContentLoaded | FCP | Request eksternal |
| --- | ---: | ---: | ---: |
| 1 | 113 ms | 524 ms | 0 |
| 2 | 90 ms | 192 ms | 0 |
| 3 | 80 ms | 204 ms | 0 |

Ketiga pengukuran memakai Chrome headless dan konteks browser baru di preview lokal. Inter benar-benar termuat pada ketiga sampel. Nilai FCP produksi belum terukur.
