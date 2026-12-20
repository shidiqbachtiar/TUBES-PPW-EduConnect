# Relasi data

```mermaid
erDiagram
  USER o|--o{ CLASS : mengajar
  CLASS o|--o{ USER : beranggotakan
  CLASS o|--o{ TASK : menerima
  USER o|--o{ TASK : membuat
  TASK ||--o{ SUBMISSION : dikumpulkan
  USER ||--o{ SUBMISSION : mengirim
  USER ||--o{ ATTENDANCE : menghadiri
  CLASS ||--o{ ATTENDANCE : mencatat
  NEWS {
    string id PK
    string title
    string summary
    datetime createdAt
  }
```

Satu kelas dapat dikelola oleh satu Guru dan Guru dapat mengelola beberapa kelas. Murid memiliki satu kelas. Tugas global menggunakan kelas kosong. Satu pasangan murid dan tugas memiliki satu pengumpulan dengan nilai 0–100 opsional. Absensi unik per murid, kelas dan tanggal. Penghapusan tugas atau murid dengan rekam akademik dibatasi oleh foreign key. Tugas yang ditulis akun yang dihapus tetap tersimpan.
