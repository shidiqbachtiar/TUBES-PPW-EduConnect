# Usulan pembagian tugas Squad Zero

Usulan ini mengikuti pembagian UTS, dengan tambahan REST, Prisma, DTO, testing, dan jalur kontribusi AI. Kesepakatan serta commit tiap anggota menunggu konfirmasi.

| Anggota | NIM | Backend dan frontend | REST, Prisma, validasi, dan pengujian | Usulan AI, security, optimasi, dan deployment |
| --- | --- | --- | --- | --- |
| Shidiq Bachtiar | 103022400044 | Auth, integrasi sesi, route guard, pipeline pengujian | Auth login/me, baca profil, validasi login, uji 401 dan sesi | Guard AI dan CORS, audit bundel, health dan konfigurasi Render |
| Khaydir | Perlu konfirmasi | Pengguna, kelas, berita, form Admin | CRUD pengguna/berita, konflik username, sanitasi, uji 400/409 | Uji akses Admin terhadap fitur AI, keamanan respons hash, uji rollout CRUD |
| Harsya | Perlu konfirmasi | Dashboard dan tugas Admin | Agregasi UI dan CRUD tugas, validasi tanggal, konflik rekam akademik | Uji draf berbeda dari tugas tersimpan, ukur chunk dashboard, uji Vercel |
| Arya | Perlu konfirmasi | Tugas Guru, pengumpulan, nilai, AI Task Assistant | Pembuatan tugas, relasi pengumpulan, PATCH nilai, pembatasan kelas | Structured output Groq, uji timeout, kuota dan konfigurasi model |
| Nasywa | Perlu konfirmasi | Absensi, roster dan kelas Guru | GET/PUT absensi, Prisma upsert, validasi kelas dan tanggal, uji 403 | Uji hak akses AI lintas role dan isolasi kelas, verifikasi indeks absensi di Neon |
| Hizzaz | Perlu konfirmasi | Tugas, berita, nilai dan dashboard Murid | GET tugas/berita/nilai, POST pengumpulan, DTO, uji akses data sendiri | Uji 403 endpoint AI, draf yang diterbitkan tampil di kelas yang tepat, uji tampilan mobile |

Setiap anggota perlu menyepakati cakupan, mengerjakan perubahan yang dapat diperiksa, menjalankan pengujian modulnya, dan mencatat commit asli dengan identitas Git masing-masing.
