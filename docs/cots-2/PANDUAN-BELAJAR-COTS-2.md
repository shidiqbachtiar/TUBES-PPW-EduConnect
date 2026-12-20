# Panduan belajar COTS 2 EduConnect

Gunakan salinan hasil ekstraksi untuk latihan. Contoh di bawah diambil dari EduConnect dan latihan dibuat untuk mempelajari cara mengisi kode yang hilang. Plotting resmi dan bagian yang akan dihapus asprak mengikuti Sheet dosen.

Untuk fokus usulan Shidiq, gunakan [materi autentikasi](MATERI-SHIDIQ-COTS-2.md), [soal isian kode](LATIHAN-SHIDIQ-COTS-2.md), dan [kunci jawaban](KUNCI-LATIHAN-SHIDIQ-COTS-2.md).

## Mulai dari halaman yang ditugaskan

| Fokus usulan | Telusuri dulu | Uji setelah melengkapi kode |
| --- | --- | --- |
| Shidiq · Login, sesi, routing | `Login.jsx` → `App.jsx` → `services/api.js` → `auth.ts` | Login berhasil, password salah, logout, akses URL role lain |
| Khaydir · Berita Admin dan Murid | `ManageNews.jsx` → `school.ts` → `StudentNews.jsx` | Buat berita sebagai Admin dan cek tampil sebagai Murid |
| Harsya · Dashboard Admin dan tugas | `Dashboard.jsx`, `ManageTasks.jsx` → `TasksWorkspace.jsx` → `academics.ts` | Buat tugas, cek dashboard, validasi tenggat |
| Arya · Tugas Guru dan penilaian | `TeacherTasks.jsx`, `TeacherSubmissions.jsx` → `academics.ts` | Nilai 0 disimpan, 101 ditolak, kelas lain tidak dapat dinilai |
| Nasywa · Absensi dan pengguna/kelas | `TeacherAttendance.jsx`, `ManageUsers.jsx` → `academics.ts`, `school.ts` | Tetapkan kelas, ubah absensi pada tanggal sama, cek pembatasan kelas |
| Hizzaz · Tugas dan nilai Murid | `StudentTasks.jsx`, `StudentGrades.jsx` → `academics.ts` | Kumpulkan tugas sendiri, cek grade setelah Guru menyimpan, uji duplikat |

## Frontend

### Komponen, JSX, props, useState, event dan form

Di [Login.jsx](../../src/pages/Login.jsx), komponen menerima `onLogin` dan `sessionError` sebagai props. State menyimpan nilai input dan status UI. JSX menghubungkan input ke setter dan event submit ke handler.

```jsx
const [username, setUsername] = useState("");
// Di JSX
<input id="username" autoComplete="username" value={username}
  onChange={(event) => setUsername(event.target.value)} required />
```

**Latihan:** isi handler yang hilang pada `<form className="login-card" onSubmit={___}>`.

**Jawaban:** `submit`. Handler memanggil `event.preventDefault()` agar browser tidak melakukan navigasi form, lalu menunggu `onLogin(username, password)`. `busy` mengunci tombol selama permintaan berjalan. `catch` dan `finally` mengisi pesan dan melepaskan status sibuk.

### List, conditional rendering, dan routing

[StudentTasks.jsx](../../src/pages/StudentTasks.jsx) memakai `data.tasks.map` untuk tabel. `task.id` dipakai sebagai key agar React mengenali setiap baris. `submission` menentukan apakah tombol kumpulkan muncul. [App.jsx](../../src/App.jsx) memilih komponen lewat React Router dan `wrap` menegakkan role tampilan.

```jsx
<Route path="/murid/nilai" element={wrap("murid", <StudentGrades />)} />
```

**Latihan:** lengkapi `key={___}` pada `<tr>` di callback `data.tasks.map((task) => ...)` dan jelaskan pemanggilan `wrap`.

**Jawaban:** `task.id`. ID merujuk item yang sama saat daftar diperbarui. `wrap` memakai role pengguna untuk memilih layout atau redirect. JWT guard dan roles guard di server tetap menentukan akses data.

### useEffect, API request, loading dan error

[useData.js](../../src/services/useData.js) mengambil resource saat endpoint atau versi refresh berubah. [RemoteStatus.jsx](../../src/components/RemoteStatus.jsx) menampilkan status pemuatan, error, dan hasil aksi.

```js
const controller = new AbortController();
const endpoints = key ? key.split("|") : [];
Promise.all(endpoints.map((path) => api(path, { signal: controller.signal })))
```

**Latihan:** lengkapi cleanup effect `return () => ___;` dan dependency `[key, ___]`.

**Jawaban:** `controller.abort()` dan `version`. Abort menghentikan permintaan lama saat halaman berpindah. Kenaikan versi meminta data baru setelah simpan. Tampilkan error bernilai string lewat komponen status.

## Backend

### Module, dependency injection, Controller, Service, dan DTO

[app.ts](../../backend/src/app.ts) mendaftarkan controller dan provider. NestJS menyuntikkan service melalui konstruktor. [auth.ts](../../backend/src/auth.ts) menerima request dan mendelegasikan pekerjaan pada service. [dto.ts](../../backend/src/dto.ts) menentukan bentuk input dan aturan validasi.

```ts
constructor(private readonly auth: AuthService) {}
// Bagian AuthController
login(@Body() dto: LoginDto) {
  return this.auth.login(dto);
}
```

**Latihan:** lengkapi `login(@___() dto: LoginDto)` dan temukan konfigurasi yang memvalidasi DTO sebelum controller berjalan.

**Jawaban:** `Body` membaca JSON request. `ValidationPipe` di `configureApp` memvalidasi DTO, mengubah tipe yang dikonfigurasi, dan menolak properti di luar whitelist.

### HTTP methods, status, JWT Guard, Roles Guard, dan exceptions

Pola di [academics.ts](../../backend/src/academics.ts) dan [school.ts](../../backend/src/school.ts) memakai GET untuk membaca, POST untuk membuat, PATCH untuk memperbarui sebagian, PUT untuk menyimpan absensi pada identitas yang sama, serta DELETE untuk menghapus. `AuthController` memakai POST dengan HTTP 200 untuk login. Create umumnya 201, hapus sukses 204. DTO tidak sah 400, sesi hilang 401, role/kelas salah 403, data tidak ditemukan 404, dan konflik 409. [database.ts](../../backend/src/database.ts) memetakan error Prisma seperti `P2002` ke 409.

```ts
const request = context.switchToHttp().getRequest<AuthRequest>();
request.user = await this.auth.authenticate(request.headers.authorization);
return true;
```

**Latihan:** isi `request.user = await this.auth.authenticate(request.headers.___);` dan pilih status untuk Murid yang memanggil endpoint nilai Guru.

**Jawaban:** `authorization`. JwtAuthGuard memverifikasi token dan mengambil profil. RolesGuard membaca metadata `@Roles`. Token Murid yang sah menghasilkan 403 karena role tidak sesuai. Pengecekan kepemilikan kelas tetap dijalankan di service jika role diizinkan.

## Database

### Prisma schema, relasi, dan CRUD

[schema.prisma](../../backend/prisma/schema.prisma) menghubungkan `Submission` dengan `Task`, user Murid, dan `Class` memakai foreign key. `@@unique([taskId, studentId])` mencegah pengumpulan kedua untuk tugas dan Murid yang sama.

```prisma
taskId      String   @db.Uuid
task        Task     @relation(fields: [taskId], references: [id], onDelete: NoAction)
```

[academics.ts](../../backend/src/academics.ts) memakai `findMany` untuk daftar terfilter, `findUnique` untuk mencari satu ID, `create` untuk tugas atau pengumpulan, `update` untuk nilai, dan `delete` untuk tugas. Perubahan yang bergantung pada cek kelas dan data terkait dilakukan dalam transaksi.

```ts
const item = await tx.submission.findUnique({ where: { id }, select: { classId: true } });
if (!item) throw new NotFoundException("Pengumpulan tidak ditemukan.");
await this.checkClass(tx, actor, item.classId);
return tx.submission.update({ where: { id }, data: { grade }, include: submissionDetails });
```

**Latihan:** lengkapi `tx.submission.update({ where: { ___ }, data: { ___ }, include: submissionDetails })` dan tentukan fungsi yang tepat untuk membuat pengumpulan.

**Jawaban:** `id` dan `grade`. Gunakan `tx.submission.create` di `submit`, setelah task dan kelas Murid diperiksa. Gunakan `findMany` untuk daftar semua pengumpulan yang cakupannya diizinkan. Foreign key menjaga riwayat ketika `delete` ditolak.

## Integrasi

### Env, request JWT, response dan CORS

[api.js](../../src/services/api.js) menyusun URL dari `VITE_API_URL`, mengambil JWT dari sessionStorage, dan mengirim request. NestJS memakai prefix `/api`. [app.ts](../../backend/src/app.ts) mengizinkan origin `FRONTEND_URL` serta header `Content-Type` dan `Authorization`. Prisma membaca `DATABASE_URL` dari lingkungan backend.

```js
const token = getToken();
const headers = {};
if (token) headers.Authorization = `Bearer ${token}`;
if (body !== undefined) headers["Content-Type"] = "application/json";
```

**Latihan:** isi `headers.Authorization = ___` dan jelaskan penanganan HTTP 204 dan 401.

**Jawaban:** template literal `Bearer ${token}`. HTTP 204 langsung mengembalikan `undefined` karena tidak ada JSON. Pada 401 dari API berproteksi, client memberi sinyal sesi kedaluwarsa dan route guard meminta pengguna masuk lagi. CORS memakai origin persis, misalnya `http://localhost:5173`. Jika request sukses di Swagger atau terminal tetapi gagal di browser, periksa origin frontend sebelum mengubah endpoint.

## Latihan singkat sebelum ujian

1. Buat salinan file yang dipilih dari tabel, lalu hapus satu handler, decorator, atau query dari salinan tersebut.
2. Pasang lagi bagian yang hilang tanpa membuka kode asli. Jalankan lint dan tes sesuai [setup lokal](SETUP-LOKAL.md).
3. Uji satu skenario berhasil dan satu skenario gagal. Bandingkan UI, HTTP status, dan perubahan di database pengujian.
