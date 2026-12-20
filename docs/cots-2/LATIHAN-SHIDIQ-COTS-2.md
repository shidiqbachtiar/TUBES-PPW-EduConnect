# Latihan isian kode Shidiq · COTS 2

Isi penanda `__1__` dan seterusnya sesuai perilaku EduConnect. Potongan dipilih dari source aktual. Ujilah jawaban di salinan latihan atau jawab di kertas. Nomor berlaku hanya dalam soal masing-masing. [Materi pendamping](MATERI-SHIDIQ-COTS-2.md).

## 1. React form dan login

File acuan `src/pages/Login.jsx`. Pertahankan kontrol input dan tunggu hasil login.

```jsx
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState("");
const [busy, setBusy] = useState(false);
async function submit(event) {
  event.__1__();
  setBusy(true);
  setError("");
  try {
    await __2__(username, password);
  } catch (error) {
    setError(error.message);
  } finally {
    setBusy(__3__);
  }
}
```

Pada JSX, lengkapi `onSubmit={__4__}` dan `onChange={(event) => __5__(event.target.value)}` untuk input username.

## 2. API, JWT browser, dan logout

File acuan `src/App.jsx`. Kirim kredensial melalui REST dan pertahankan dua bagian sesi saat login. Hapus keduanya saat logout.

```js
async function login(username, password) {
  const result = await api(__1__, { method: "__2__", body: { username, password } });
  setToken(result.__3__);
  setProfile(result.__4__);
  setSessionError("");
}
function logout() {
  setToken(__5__);
  setProfile(__6__);
  setChecking(false);
  setSessionError("");
}
```

Pertanyaan tambahan. Apakah logout ini memanggil endpoint tertentu?

## 3. Request client, environment frontend, dan status

File acuan `src/services/api.js`. Pemanggilan fetch dan penanganan kegagalan koneksi berada di antara dua fragmen.

```js
const baseUrl = (import.meta.env.__1__ || "http://localhost:3000/api").replace(/\/$/, "");
const headers = {};
if (token) headers.Authorization = __2__;
if (body !== undefined) headers["Content-Type"] = "application/json";
```

```js
if (response.status === __3__) return undefined;
const payload = await response.json().catch(() => null);
if (response.ok) return payload;
if (response.status === __4__ && token && token === getToken() && path !== "/auth/login") {
  window.dispatchEvent(new Event("__5__"));
}
```

## 4. Auth Controller dan Login DTO

File acuan `backend/src/auth.ts` dan `backend/src/dto.ts`. Fragmen controller di bawah menyingkat dekorator dokumentasi dan rate limit untuk latihan.

```ts
@Post("login")
@__1__()
@HttpCode(200)
login(@__2__() dto: __3__) {
  return this.auth.__4__(dto);
}
```

```ts
@ApiProperty({ maxLength: 50 })
@Transform(__5__)
@IsString()
@Matches(/^[a-z0-9][a-z0-9._-]{2,49}$/)
username!: string;
```

Pertanyaan tambahan. Status HTTP apa yang diharapkan jika body mengirim field `role`?

## 5. Prisma User, Auth Service, dan bcrypt

File acuan `backend/src/auth.ts` dan `backend/prisma/schema.prisma`.

```ts
const record = await this.db.user.__1__({
  where: { __2__: dto.username },
  select: { ...publicUser, __3__: true },
});
const valid = await bcrypt.__4__(dto.password, record?.passwordHash ?? await this.dummyHash);
if (!record || !valid || Buffer.byteLength(dto.password) > __5__) {
  throw new UnauthorizedException("Username atau password tidak sesuai.");
}
const { __6__, ...user } = record;
return { accessToken: await this.jwt.signAsync({ __7__: user.id }), user };
```

Pertanyaan tambahan. Constraint Prisma apa yang membuat pencarian berdasarkan username tepat?

## 6. JWT Guard dan pemulihan profil

File acuan `backend/src/auth.ts` dan `src/App.jsx`.

```ts
if (this.reflector.getAllAndOverride<boolean>("__1__", [context.getHandler(), context.getClass()])) return true;
const request = context.switchToHttp().getRequest<AuthRequest>();
request.user = await this.auth.__2__(request.headers.__3__);
return true;
```

```ts
({ sub } = await this.jwt.__4__<{ sub: string }>(token, { algorithms: ["__5__"] }));
```

Pada App, lengkapi `api("__6__", { signal: controller.signal })` saat memulihkan profil. Apa yang dilakukan service dengan `sub`?

## 7. Roles Guard

File acuan `backend/src/auth.ts`. Terapkan metadata dari handler atau controller.

```ts
const roles = this.reflector.getAllAndOverride<Role[]>("__1__", [context.getHandler(), context.getClass()]);
if (roles && !roles.includes(context.switchToHttp().getRequest<AuthRequest>().user?.__2__)) {
  throw new __3__("Peran ini tidak memiliki akses.");
}
return true;
```

Bandingkan hasil panggilan penilaian tanpa token dengan token Murid yang valid.

## 8. Protected Route dan routing tiga role

File acuan `src/App.jsx`. Lengkapi beranda dan pengecekan role.

```jsx
const roleMap = { ADMIN: "admin", TEACHER: "guru", STUDENT: "murid" };
const homes = { admin: "__1__", guru: "__2__", murid: "__3__" };
const wrap = (role, element) => user?.role === __4__
  ? <Layout user={user} onLogout={logout}>{element}</Layout>
  : <Navigate to={__5__} replace />;
```

Prediksi hasil ketika Murid membuka `/users` dan pengunjung membuka `/murid/nilai`.

## 9. Environment backend dan konfigurasi JWT

File acuan `backend/src/app.ts`, `backend/src/database.ts`, dan `backend/.env.example`.

```ts
const secret = process.env.__1__;
const expiresIn = Number(process.env.__2__ ?? __3__);
```

```ts
origin: [process.env.__4__ ?? "http://localhost:5173"],
```

```ts
const connectionString = process.env.__5__;
```

Jelaskan hasil pengaturan `JWT_EXPIRES_IN=1h` serta tempat menyimpan nilai sensitif agar tidak masuk ke frontend.

## 10. Diagnosis error handling

Isi status atau hasil yang hilang. Gunakan `LoginDto`, `AuthService`, `RolesGuard`, dan `api.js` sebagai acuan.

| Skenario | Jawaban |
| --- | --- |
| Login dengan username terlalu pendek | `__1__` |
| Login dengan format valid dan password salah | `__2__` |
| Memanggil profil dengan JWT kedaluwarsa | `__3__` |
| Murid dengan JWT sah memanggil endpoint penilaian Guru | `__4__` |
| API belum berjalan dan fetch gagal sebelum respons | `__5__` |

Setelah menjawab, buka [kunci dan penjelasan](KUNCI-LATIHAN-SHIDIQ-COTS-2.md).
