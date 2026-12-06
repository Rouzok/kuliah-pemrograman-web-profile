# Tugas: Latihan Mandiri: Back-End untuk Halaman Profil

**Mata Kuliah:** Perancangan dan Pemrograman Web  
**Topik:** REST API · PostgreSQL · Prisma

Lanjutkan proyek `profil.html` milikmu. Kini jadwal kuliahnya tidak lagi disimpan di memori, melainkan di database sungguhan.

---

## Prasyarat / Bagian yang Sudah Selesai

- [x] Halaman profil dengan HTML semantik dan CSS eksternal
- [x] JavaScript: tombol sembunyikan jadwal dan validasi form
- [x] React: kartu profil jadi komponen ber-props, daftar pakai `.map()`
- [x] AJAX: jadwal diambil dari berkas JSON, bukan ditulis di HTML
- [x] NestJS: API jadwal dengan module, controller, service, dan DTO

---

## Tambahan Baru – PostgreSQL dan Prisma

- [x] Pasang PostgreSQL, lalu buat satu basis data untuk proyekmu
- [x] Tulis `prisma/schema.prisma` berisi model `Jadwal`
- [x] Beri tipe yang tepat dan satu `@unique` agar jadwal tidak bentrok
- [x] Jalankan `prisma migrate dev`, lalu `prisma generate`
- [x] Ubah service agar membaca dan menulis lewat Prisma, bukan dari array
- [x] Tambahkan `page` dan `limit` pada `GET /api/jadwal`
- [x] Buka Prisma Studio, pastikan baris yang kamu simpan benar-benar ada

---

## Bukti yang Wajib Dilampirkan

- [x] **Tangkapan layar Prisma Studio:** Satu tangkapan layar Prisma Studio yang memperlihatkan baris jadwalmu sendiri. Inilah bukti data benar-benar tersimpan, bukan hanya tampil di layar.
- [x] **Tangkapan layar Swagger:** Tangkapan layar Swagger untuk `GET` dan `POST /api/jadwal`, lengkap dengan kode statusnya — termasuk satu contoh data yang ditolak server.

---

## Ketentuan Pengumpulan

> Dikumpulkan sebagai folder proyek tanpa `node_modules`, disertai berkas migrasi dan tangkapan layar hasil uji tiap endpoint.
