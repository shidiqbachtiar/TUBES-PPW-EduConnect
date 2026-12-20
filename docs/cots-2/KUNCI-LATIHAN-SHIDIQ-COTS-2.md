# Kunci latihan Shidiq · COTS 2

Gunakan setelah mengerjakan [soal](LATIHAN-SHIDIQ-COTS-2.md). Nama fungsi dan nilai berikut mengikuti source code EduConnect.

| Soal | Isian sesuai urutan |
| --- | --- |
| 1 · React form | `preventDefault`, `onLogin`, `false`, `submit`, `setUsername` |
| 2 · Login dan logout | `"/auth/login"`, `POST`, `accessToken`, `user`, `null`, `null` |
| 3 · Client API | `VITE_API_URL`, template literal `` `Bearer ${token}` ``, `204`, `401`, `educonnect-session-expired` |
| 4 · Controller dan DTO | `Public`, `Body`, `LoginDto`, `login`, `normalizeUsername` |
| 5 · Prisma dan bcrypt | `findUnique`, `username`, `passwordHash`, `compare`, `72`, `passwordHash`, `sub` |
| 6 · JWT Guard | `public`, `authenticate`, `authorization`, `verifyAsync`, `HS256`, `/auth/me` |
| 7 · Roles Guard | `roles`, `role`, `ForbiddenException` |
| 8 · Protected Route | `/dashboard`, `/guru`, `/murid`, `role`, `home` |
| 9 · Environment backend | `JWT_SECRET`, `JWT_EXPIRES_IN`, `3600`, `FRONTEND_URL`, `DATABASE_URL` |
| 10 · Error handling | `400`, `401`, `401`, `403`, error koneksi tanpa status HTTP |

## Penjelasan

1. **React form.** `preventDefault()` menghentikan submit HTML bawaan. `onLogin` adalah prop dari App. State `busy` diaktifkan selama request dan dilepas lewat `finally`. Di JSX, `submit` terhubung ke form dan setter `setUsername` membuat input terkontrol.
2. **Login dan logout.** Request POST membawa username dan password sebagai JSON. Respons berisi `accessToken` dan `user`. Saat logout, token dan profil dihapus secara lokal, lalu route guard mengarahkan pengguna ke halaman login. Alur ini berlangsung tanpa request logout.
3. **Client API.** URL dasar dari Vite sudah menyertakan `/api`. Token menggunakan header Bearer. `204` mengembalikan `undefined` karena respons tanpa body. `401` pada request terproteksi dengan token sesi yang tetap sama mengirim event sesi kedaluwarsa. Error login tetap ditangani oleh form.
4. **Controller dan DTO.** `Public()` memberi jalan masuk sebelum token terbit. `Body()` membaca JSON dan `LoginDto` mengatur validasi. Nama pengguna dirapikan oleh transform. Field tambahan seperti `role` ditolak dengan HTTP 400 oleh whitelist yang dikonfigurasi untuk menolak field asing.
5. **Prisma dan bcrypt.** `User.username` ditandai `@unique`, sehingga `findUnique` dapat mencari satu akun. Bcrypt membandingkan password dengan hash. Batas `Buffer.byteLength` adalah 72 byte. Hash dikeluarkan dari respons, lalu ID pengguna masuk ke claim JWT `sub`.
6. **JWT Guard.** Metadata `public` mengecualikan route login. `authenticate` membaca header Authorization dan memverifikasi signature serta masa berlaku JWT. Service menggunakan `sub` sebagai ID untuk membaca profil terbaru. Saat reload, frontend meminta profil melalui `GET /api/auth/me`.
7. **Roles Guard.** Metadata `roles` berasal dari dekorator `@Roles`. Penilaian tanpa token menghasilkan 401 dari JWT Guard. Token Murid yang valid menghasilkan 403 dari RolesGuard karena penilaian adalah akses Guru.
8. **Protected Route.** `roleMap` menerjemahkan role backend menjadi role UI. Pengguna melihat layout saat role sesuai. Murid yang membuka `/users` kembali ke `/murid`, sedangkan pengunjung yang membuka `/murid/nilai` diarahkan ke `/`.
9. **Environment.** `JWT_EXPIRES_IN` diproses dengan `Number` dan harus berupa bilangan bulat positif. Nilai `1h` menyebabkan startup backend gagal validasi. Simpan secret JWT, URL database, dan password seed di `backend/.env` privat atau environment proses. `FRONTEND_URL` harus sama dengan origin browser.
10. **Error handling.** DTO menolak input tidak valid dengan 400. Backend memberi 401 saat kredensial atau sesi tidak sah, dan 403 jika role tidak diizinkan. Jika koneksi gagal sebelum respons, `api.js` menampilkan pesan bahwa API tidak terjangkau dan form mengembalikan status tombol dari sibuk.
