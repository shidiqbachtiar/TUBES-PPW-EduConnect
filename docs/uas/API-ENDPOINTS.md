# REST API

Prefix `/api`. Dokumentasi interaktif di `/api/docs`. Koleksi menggunakan GET, pembuatan POST dengan 201, perubahan PATCH dengan 200 dan penghapusan DELETE dengan 204. Parameter ID berbentuk UUID. Permintaan bersifat JSON.

| Resource | Operasi |
| --- | --- |
| `/health` | GET untuk mengecek koneksi database |
| `/auth/login`, `/auth/me` | POST login dengan 200, GET profil |
| `/users` | GET daftar dengan pencarian opsional `?q=`, POST, PATCH `/:id`, DELETE `/:id` |
| `/classes` | GET daftar, POST, PATCH `/:id`, DELETE `/:id` |
| `/news` | GET daftar, POST, PATCH `/:id`, DELETE `/:id` |
| `/tasks` | GET daftar, POST, PATCH `/:id`, DELETE `/:id` |
| `/submissions` | GET daftar, POST pengumpulan, PATCH `/:id/grade` |
| `/attendance` | GET berdasarkan kelas/tanggal, PUT per murid dan tanggal |
| `/ai/task-draft` | POST khusus Guru. Terima `topic` dan konteks opsional `subject`, `difficulty`, `instructions`. Kembalikan `title` dan `description` dengan HTTP 200. |

Validasi memberi 400, kredensial/token bermasalah 401, role atau kelas di luar cakupan 403, ID tidak ada 404, konflik 409, batas frekuensi 429, dan gangguan provider ditangani sebagai 502/503/504.
