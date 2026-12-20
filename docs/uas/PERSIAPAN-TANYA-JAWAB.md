# Persiapan tanya jawab UAS

| Pertanyaan | Jawaban |
| --- | --- |
| Mengapa murid tidak bisa melihat nilai orang lain? | Backend mengambil identitas dari JWT dan memfilter pengumpulan berdasarkan ID murid. |
| Bagaimana mencegah pengumpulan ganda? | PostgreSQL menerapkan unique constraint pada pasangan tugas dan murid. |
| Apa yang terjadi jika Guru berpindah kelas? | Hak akses memakai penugasan kelas saat ini. Pengumpulan menyimpan kelas historis dan penghapusan data yang masih dirujuk ditolak. |
| Kapan hasil Groq masuk database? | Endpoint AI hanya mengembalikan draf. Guru meninjau dan memicu simpan melalui endpoint tugas. |
| Apa yang diuji tanpa Groq live? | Kontrak JSON, timeout, status kegagalan, role, serta proses tinjau dan simpan dengan respons fixture. |
| Mengapa data tetap ada setelah refresh? | Halaman memanggil REST dan data dibaca dari PostgreSQL. Browser menyimpan token sesi. |
| Bagaimana rute Vercel bertahan setelah refresh? | Rewrite mengarahkan rute SPA ke index.html dan React Router memilih halaman. |
