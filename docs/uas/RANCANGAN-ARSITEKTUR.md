# Arsitektur EduConnect

```mermaid
flowchart LR
  Browser[React di browser] -->|HTTPS dan JWT Bearer| API[NestJS REST API]
  API -->|Prisma| DB[(PostgreSQL / Neon)]
  API -->|Topik tugas| Groq[Groq API]
  Groq -->|JSON terstruktur| API
```

Browser mengirim username/password melalui login. Server memvalidasi DTO, memverifikasi bcrypt dan menerbitkan JWT berjangka waktu. Server membaca ulang profil berdasarkan sub JWT saat menerima permintaan terproteksi. Profil terbaru menentukan role serta kelas. Browser menahan token per tab lewat sessionStorage dan mengakhirinya saat logout atau 401. Semua data masukan diperlakukan sebagai teks biasa.

Form Guru mengirim topik ke backend. Server membatasi input dan frekuensi, meneruskan topik serta instruksi sistem ke Groq, lalu menormalisasi judul dan isi draf. Guru dapat mengedit isinya dan menyimpan lewat endpoint tugas. Trust boundary berada di API, koneksi database, dan koneksi Groq. Kredensial database dan Groq hanya tersedia di backend.
