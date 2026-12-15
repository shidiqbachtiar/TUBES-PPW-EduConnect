# Materi praktik Shidiq Bachtiar · COTS 2

103022400044 · Squad Zero · EduConnect Simplified. Fokus usulan mencakup alur masuk, sesi, dan routing. Gunakan [soal isian](LATIHAN-SHIDIQ-COTS-2.md) lalu bandingkan dengan [kunci](KUNCI-LATIHAN-SHIDIQ-COTS-2.md). Contoh mengikuti source code versi pengumpulan Simplified. Bagian kode di sekeliling potongan disingkat di dokumen.

## 1. Login frontend dan React form handling

[Login.jsx](../../src/pages/Login.jsx) menyimpan `username`, `password`, `error`, dan `busy` pada state. Input terkontrol memakai `value` dan `onChange`. Form menjalankan `onSubmit={submit}`. Tombol memakai `disabled={busy}` untuk membatasi submit ganda.

```jsx
async function submit(event) {
  event.preventDefault();
  setBusy(true);
  setError("");
  try {
    await onLogin(username, password);
  } catch (error) {
    setError(error.message);
  } finally {
    setBusy(false);
  }
}
```

`preventDefault()` menahan navigasi HTML bawaan. Prop `onLogin` diberikan oleh [App.jsx](../../src/App.jsx), sehingga halaman login menangani form dan App menangani sesi. Jika gagal, pesan muncul lewat `role="alert"`. State `busy` kembali kosong pada jalur sukses maupun gagal.

## 2. API request, pemulihan sesi, dan logout

[api.js](../../src/services/api.js) menambahkan header JSON saat ada body dan Bearer saat ada token. Prefix `/api` berasal dari URL dasar. `AppRoutes.login` memanggil:

```js
const result = await api("/auth/login", { method: "POST", body: { username, password } });
setToken(result.accessToken);
setProfile(result.user);
```

`setToken` menyimpan JWT di `sessionStorage`. Ketika tab dimuat ulang, `App.jsx` memeriksa token dan memanggil `api("/auth/me", { signal: controller.signal })`. UI menampilkan “Memeriksa sesi…” selama permintaan ini. Cleanup effect memanggil `controller.abort()` dan menghapus pendengar event. Jika backend tidak terjangkau, pilihan “Coba lagi” menaikkan state `attempt` sehingga effect dijalankan ulang.

Tombol Keluar di [Sidebar.jsx](../../src/components/Sidebar.jsx) memanggil `onLogout`. Di `App.jsx`, `logout` menjalankan `setToken(null)`, mengosongkan profil, serta mereset status pemeriksaan dan error. `setToken(null)` menghapus token dari storage. Rute terproteksi lalu mengarahkan ke `/`. JWT yang sudah terbit berlaku sesuai masa kadaluwarsa, sehingga logout pada tab berfungsi dengan menghapus salinan token browser.

## 3. Auth Controller dan Login DTO

[auth.ts](../../backend/src/auth.ts) mendefinisikan `@Controller("auth")`. Prefix global `api` ditetapkan di [app.ts](../../backend/src/app.ts). Maka `@Post("login")` menerima POST `/api/auth/login`, sedangkan `@Get("me")` melayani GET `/api/auth/me`. Login menggunakan `@Public()` dan `@HttpCode(200)`; `me` mengembalikan `request.user` dari guard.

```ts
login(@Body() dto: LoginDto) {
  return this.auth.login(dto);
}
```

[dto.ts](../../backend/src/dto.ts) mendefinisikan `LoginDto`. `normalizeUsername` merapikan spasi dan menurunkan kapital pada input string. `@Matches(/^[a-z0-9][a-z0-9._-]{2,49}$/)` membatasi username ke 3–50 karakter berpola. Password wajib berupa string tidak kosong dengan panjang maksimal 72 karakter dan dipertahankan sebagaimana diketik. `ValidationPipe` menjalankan transformasi, whitelist, dan penolakan properti asing. `AuthService` menambahkan batas 72 **byte**, yang bisa berbeda dari jumlah karakter Unicode.

## 4. Prisma User, Auth Service, bcrypt, dan penerbitan JWT

[schema.prisma](../../backend/prisma/schema.prisma) mendefinisikan `User.id` sebagai UUID, `username` unik, `passwordHash`, dan `role`. `classId` opsional menghubungkan murid dengan kelas. [seed.mjs](../../backend/prisma/seed.mjs) membuat hash akun demo dengan `bcrypt.hash`. [school.ts](../../backend/src/school.ts) memakai bcrypt untuk akun yang dibuat atau diperbarui oleh Admin.

```ts
const record = await this.db.user.findUnique({
  where: { username: dto.username },
  select: { ...publicUser, passwordHash: true },
});
const valid = await bcrypt.compare(dto.password, record?.passwordHash ?? await this.dummyHash);
```

`findUnique` cocok dengan constraint username. Perbandingan memakai hash cadangan ketika akun tidak ditemukan agar backend tetap melakukan pekerjaan bcrypt. Kredensial salah menghasilkan pesan umum yang sama. Setelah valid, `const { passwordHash, ...user } = record` memisahkan hash dari profil respons. `this.jwt.signAsync({ sub: user.id })` menaruh ID pengguna pada claim `sub`. Modul JWT di [app.ts](../../backend/src/app.ts) memakai HS256, `JWT_SECRET`, dan masa berlaku dalam detik.

## 5. JWT Guard, Roles Guard, dan Protected Route

[auth.ts](../../backend/src/auth.ts) memuat dua guard. `JwtAuthGuard` mengecualikan route dengan metadata `Public`; pada rute lain ia memberi header Authorization kepada `AuthService.authenticate`. Service mengambil token Bearer, memverifikasinya dengan HS256, lalu mengambil profil terkini dari PostgreSQL berdasarkan `sub`.

```ts
const request = context.switchToHttp().getRequest<AuthRequest>();
request.user = await this.auth.authenticate(request.headers.authorization);
return true;
```

`RolesGuard` membaca metadata handler atau controller dari `@Roles(...)` dan membandingkannya dengan `request.user.role`. Jika role di luar cakupan, guard melempar `ForbiddenException`. Login mendapat akses publik, profil `me` memerlukan JWT valid, dan endpoint seperti penilaian juga membatasi role. Service akademik masih mengecek kelas dan kepemilikan setelah guard.

`App.jsx` menggunakan `wrap(role, element)` sebagai **Protected Route** lokal. `roleMap` menerjemahkan ADMIN, TEACHER, STUDENT menjadi admin, guru, murid, lalu `homes` mengarahkan ke halaman masing-masing. `wrap` menampilkan layout saat role cocok. Jika sesi kosong, `home` bernilai `/`; jika role berbeda, pengguna diarahkan ke beranda perannya. Backend mengambil keputusan akses API secara mandiri.

Pada versi Simplified, `Layout` di `src/App.jsx` merender topbar langsung dan memakai `roleLabels[user.role]` untuk badge. Menu navigasi dan tombol Keluar ada di `src/components/Sidebar.jsx`.

| Role token | Role di React | Rute yang diizinkan UI |
| --- | --- | --- |
| `ADMIN` | `admin` | `/dashboard`, `/news`, `/users`, `/tasks` |
| `TEACHER` | `guru` | `/guru`, `/guru/pengumpulan`, `/guru/absensi` |
| `STUDENT` | `murid` | `/murid`, `/murid/nilai`, `/murid/berita` |

## 6. Environment variables aktual

Frontend membaca [contoh env root](../../.env.example) melalui Vite. Backend memuat env dari [contoh backend](../../backend/.env.example) melalui `dotenv/config` atau environment proses. Jalankan perintah backend dengan setup yang membuat direktori `backend/` menjadi direktori kerja, seperti `npm.cmd --prefix backend start`. Nilai `VITE_*` dapat terlihat di bundle browser. Gunakan placeholder di dokumen dan simpan nilai rahasia privat.

| Key | Lokasi pemakaian | Contoh lokal dan status |
| --- | --- | --- |
| `VITE_API_URL` | Frontend `src/services/api.js` | Opsional, default `http://localhost:3000/api` |
| `DATABASE_URL` | `backend/src/database.ts`, `backend/prisma.config.ts`, seed | Wajib untuk operasi database. `postgresql://USERNAME:PASSWORD@localhost:5432/educonnect` |
| `JWT_SECRET` | `backend/src/app.ts` | Wajib. Ganti placeholder `<secret-acak>` secara privat dengan secret acak minimal 32 karakter |
| `JWT_EXPIRES_IN` | `backend/src/app.ts` | Opsional. Bilangan bulat positif dalam detik, default `3600` |
| `FRONTEND_URL` | `backend/src/app.ts` | Opsional. Origin CORS persis, default `http://localhost:5173` |
| `PORT` | `backend/src/main.ts` | Opsional, default `3000` |
| `GROQ_API_KEY`, `GROQ_MODEL` | `backend/src/ai.ts` | Opsional untuk COTS 2. Key dapat kosong; model default `openai/gpt-oss-20b` |
| `SEED_ADMIN_USERNAME`, `SEED_ADMIN_PASSWORD` | `backend/prisma/seed.mjs` | Nama opsional, default `admin`. Password wajib saat seed. Placeholder `<password-demo-admin>` |
| `SEED_DEMO_PASSWORD` | `backend/prisma/seed.mjs` | Wajib saat seed `--demo`. Placeholder `<password-demo-guru-murid>` |
| `TEST_DATABASE_URL` | `backend/test/api.e2e.spec.ts` | Opsional, database khusus tes berakhiran `_test`. Pakai pola `DATABASE_URL` dengan nama `educonnect_test` |
| `NODE_ENV` | Seed dan suite integrasi | Opsional. `production` membatasi seed demo dan suite integrasi |
| `RENDER` | `backend/src/app.ts` | Flag lingkungan hosting. Kosong saat COTS 2 lokal |

## 7. Error handling yang perlu dikenali saat praktik

| Kasus | Yang terjadi |
| --- | --- |
| Username berformat salah, body tidak lengkap, atau ada field asing | HTTP 400 dari `ValidationPipe`. Client menggabungkan array pesan jika API mengirimkannya. |
| Username/password salah | HTTP 401 dari `AuthService.login`. Form menampilkan pesan untuk memperbaiki kredensial. |
| Token hilang, invalid, atau kedaluwarsa | HTTP 401 dari autentikasi backend. Untuk respons 401 pada request terproteksi dengan token sesi yang masih sama, `api.js` memicu event `educonnect-session-expired`. App menghapus sesi lalu menampilkan pesan untuk masuk kembali. |
| Token sah dengan role keliru | HTTP 403. Pesan ditampilkan oleh pemanggil API. Sesi dapat tetap digunakan pada route yang diizinkan. |
| Percobaan login melebihi batas | HTTP 429. Controller menetapkan 8 percobaan per 60 detik untuk login. |
| API tidak terjangkau | `fetch` dapat melempar sebelum HTTP status tersedia. Client membuat pesan koneksi. Pembatalan request meneruskan `AbortError`. |

Untuk cek praktik, gunakan [setup lokal](SETUP-LOKAL.md), akun demo yang Anda buat, dan browser. Uji login per role, refresh, logout, satu input invalid, satu kredensial yang salah, dan satu rute yang tidak diizinkan untuk role tersebut. Gunakan token dari sesi lokal saat perlu mencoba Swagger dan simpan nilainya di perangkat Anda.
