# Setup EduConnect untuk COTS 2

Jalankan dari folder hasil ekstraksi ZIP yang memuat `package.json` dan `backend/`. Contoh memakai PowerShell, Node.js 22.12+ dan PostgreSQL lokal. Gunakan PostgreSQL 18 bila ingin menyamai lingkungan uji.

## 1. Database dan konfigurasi

1. Pastikan layanan PostgreSQL aktif. Buat database kosong bernama `educonnect` lewat pgAdmin atau `createdb -h localhost -p 5432 -U postgres educonnect` jika `createdb` tersedia di PATH. Pakai role yang punya hak membuat tabel dan tipe pada database tersebut. Sesuaikan port, username, dan nama database milik Anda.
2. Salin konfigurasi contoh. Pertahankan origin frontend yang sama antara URL yang dibuka browser dan nilai `FRONTEND_URL`.

```powershell
Copy-Item .env.example .env
Copy-Item backend/.env.example backend/.env
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

Isi `DATABASE_URL` dan hasil generator `JWT_SECRET` di `backend/.env` privat. Jika password database memuat karakter khusus URL, gunakan URL encoding pada bagian password. Pilih nilai privat yang berbeda untuk `SEED_ADMIN_PASSWORD` dan `SEED_DEMO_PASSWORD`, minimal 12 karakter dan maksimal 72 byte. Biarkan `GROQ_API_KEY` kosong selama COTS 2. AI Task Assistant akan menampilkan bahwa provider belum dikonfigurasi saat tombol draf dipakai.

## 2. Dependensi, Prisma, dan seed

```powershell
npm.cmd ci
npm.cmd --prefix backend ci
npm.cmd --prefix backend run build
npm.cmd --prefix backend run migrate
npm.cmd --prefix backend run seed -- --demo
```

Build backend menjalankan `prisma generate` sebelum TypeScript. Migrasi mengaplikasikan SQL ke database yang ditentukan oleh `DATABASE_URL`. Seed demo memerlukan database lokal dan mempertahankan password akun yang sebelumnya sudah ada. Gunakan database baru untuk simulasi yang bersih.

## 3. Menjalankan dan memeriksa aplikasi

Jalankan perintah berikut pada dua terminal, masing-masing dari root proyek hasil ekstraksi.

```powershell
npm.cmd --prefix backend start
npm.cmd run dev
```

- Frontend di [localhost:5173](http://localhost:5173).
- Health database di [localhost:3000/api/health](http://localhost:3000/api/health).
- Swagger di [localhost:3000/api/docs](http://localhost:3000/api/docs).

| Peran | Username seed | Password di `backend/.env` |
| --- | --- | --- |
| Admin | `admin` atau nilai `SEED_ADMIN_USERNAME` | `SEED_ADMIN_PASSWORD` |
| Guru | `budi.santoso` atau `dedi.kurniawan` | `SEED_DEMO_PASSWORD` |
| Murid | `alya.putri` atau `citra.maharani` | `SEED_DEMO_PASSWORD` |

Budi menangani kelas Alya. Gunakan pasangan tersebut untuk mencoba alur tugas, pengumpulan, penilaian, dan absensi.

## 4. Build dan tes lokal

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd --prefix backend run typecheck
npm.cmd --prefix backend test
```

Jika pembatasan akses direktori Windows mengganggu Vite, gunakan build dan preview berikut. Rute, login, serta API tetap dapat diuji lewat origin yang sama dengan setup di atas.

```powershell
npm.cmd run build -- --configLoader native
npm.cmd run preview -- --configLoader native --port 5173 --strictPort
```

Untuk menjalankan suite integrasi, siapkan database kosong terpisah yang berakhiran `_test` dan gunakan PowerShell baru agar koneksi pengembangan di terminal lain tetap terpisah.

```powershell
$env:TEST_DATABASE_URL = 'postgresql://USERNAME:PASSWORD@localhost:5432/educonnect_test'
$env:DATABASE_URL = $env:TEST_DATABASE_URL
npm.cmd --prefix backend run migrate
npm.cmd --prefix backend test
```

Ganti placeholder secara lokal. Suite integrasi dilewati jika `TEST_DATABASE_URL` kosong. Gunakan database khusus tes karena suite membuat data uji. Simpan file `.env` dan nilai rahasia di perangkat Anda.
