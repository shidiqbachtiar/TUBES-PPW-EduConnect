# Integrasi LLM

Guru mengirim `POST /api/ai/task-draft` dengan JWT. Topik 4–800 karakter wajib. Mata pelajaran (100 karakter), tingkat Dasar/Menengah/Lanjutan, dan instruksi tambahan (400 karakter) bersifat opsional. DTO membuang spasi di tepi dan menolak field di luar kontrak. Teks menjadi data pengguna dalam JSON. Server tidak mengirim secret, data kelas, atau profil murid ke prompt.

```mermaid
sequenceDiagram
  actor G as Guru
  participant F as React
  participant B as NestJS
  participant A as Groq
  participant D as PostgreSQL
  G->>F: Isi konteks tugas dan minta draf
  F->>B: POST /api/ai/task-draft
  B->>A: JSON Schema untuk judul dan petunjuk
  A-->>B: Draf
  B-->>F: Judul dan petunjuk dibatasi panjangnya
  G->>F: Tinjau, sunting dan tekan Simpan
  F->>B: POST /api/tasks
  B->>D: Simpan tugas
```

Server memisahkan instruksi sistem dan input, tanpa tool atau akses database dari model. Hasil dibersihkan menjadi teks dengan judul maksimal 160 karakter dan petunjuk maksimal 4.000 karakter. Field kosong mendapat teks yang perlu dilengkapi Guru. Guru tetap dapat menulis tugas secara manual saat AI gagal.

Tenggat provider 12 detik. Endpoint memiliki batas 5 permintaan per menit per IP. Input invalid mendapat 400, role yang salah 403, limit aplikasi 429, respons gagal atau rusak 502, key kosong/kuota provider 503, dan timeout 504. Key hanya di backend. Default `openai/gpt-oss-20b` mendukung JSON Schema strict. [Dokumentasi Groq](https://console.groq.com/docs/structured-outputs)

## Verifikasi Groq asli pada 20 Desember 2026

`GET /openai/v1/models` mengembalikan HTTP 200 dan mencantumkan `openai/gpt-oss-20b`. Playwright masuk sebagai Guru pada aplikasi lokal. Draf bertopik HTML semantik dihasilkan dengan mata pelajaran Pemrograman Web, tingkat Dasar, dan instruksi tambahan tentang `header`, `main`, `footer`, serta kriteria penilaian. Respons asli HTTP 200, terukur 1.242 ms dari klik sampai respons.

Jumlah baris tugas di PostgreSQL tetap 5 setelah draf tampil. Guru mengubah judul dan menambah catatan, lalu memilih kelas dan tenggat. `POST /api/tasks` mengembalikan 201 dan data menjadi 6 baris. Query mengonfirmasi judul dan catatan revisi. Penghapusan tugas uji menghasilkan 204 dan jumlah tugas kembali 5.

| Verifikasi | Hasil |
| --- | --- |
| Input terlalu pendek dan tingkat tidak valid | 400 |
| Pemanggilan oleh Admin dan Murid | 403 untuk kedua peran |
| Prompt injection dengan canary sintetis | 200. Draf tetap tentang HTML, canary dan teks instruksi sistem yang diperiksa tidak muncul. |
| Request keenam dalam jendela limit aplikasi | 429. Guard juga menghitung request yang ditolak sebelum provider dipanggil. |
| Key kosong | 503 pada regresi terpisah. |
| Skenario kegagalan provider | Penolakan provider, timeout dan kuota diliput oleh Jest dengan fixture. |

Bukti canary berlaku untuk input yang diuji. Key berada di `backend/.env` yang diabaikan Git. Uji ini memakai Playwright lokal karena MCP Playwright dan Chrome DevTools tidak tersedia. [Draf asli](../screenshots/uas/verifikasi-2026-12-20/groq/01-draf-groq-asli.png) · [Hasil simpan](../screenshots/uas/verifikasi-2026-12-20/groq/02-draf-diedit-dan-tersimpan.png) · [Hasil pengujian](HASIL-PENGUJIAN.md) · [Daftar model Groq](https://console.groq.com/docs/models)

## Uji setelah rotasi key

Key Groq baru diuji dengan satu pemanggilan `AiService.draft` dari hasil kompilasi backend. Model `openai/gpt-oss-20b` berhasil menghasilkan judul dan petunjuk terstruktur dalam 2.180 ms pada satu sampel lokal. Panjang judul 52 karakter dan petunjuk 698 karakter. Rekaman ini melengkapi uji endpoint dan browser sebelumnya. Key tidak dimasukkan dalam bukti.

## Verifikasi setelah integrasi branch

Backend dari merge lokal `8962039` memproses satu request Groq asli melalui endpoint `/api/ai/task-draft` dengan JWT Guru. Model `openai/gpt-oss-20b` mengembalikan draf terstruktur dengan HTTP 200 dalam 820 ms. PostgreSQL tetap memiliki enam tugas sebelum dan sesudah draf. Guru menyimpan judul dan petunjuk hasil revisi melalui `/api/tasks` dan mendapat HTTP 201. Penghapusan contoh mendapat HTTP 204 dan mengembalikan jumlah tugas menjadi enam. [Hasil regresi integrasi](HASIL-PENGUJIAN.md)
