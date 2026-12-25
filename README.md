# Undangan pernikahan digital

Undangan satu halaman bertema adat Solo, lengkap dengan dashboard untuk mengelola tamu. HTML, CSS, dan JavaScript biasa, tanpa framework dan tanpa build.

Semua nama, foto, tanggal, lokasi, dan nomor rekening di repo ini adalah contoh.

## Isi

| Folder atau file | Isi |
|---|---|
| `undangan-nikah/` | Halaman undangan |
| `buat-link-tamu.html` | Dashboard tamu, dipasang di `/buattamu` |
| `hosting/` | Halaman 404 dan pengunci password untuk Vercel |
| `supabase/` | SQL dan panduan database |
| `panduan/` | Buku panduan untuk pengelola undangan (HTML dan PDF) |
| `siapkan-upload.ps1` | Menyusun folder `siap-upload/` |

## Mencoba

Buka `undangan-nikah/index.html` di browser. Tambahkan `?to=Nama` di akhir alamat untuk menampilkan nama tamu. Selama Supabase belum diisi, ucapan hanya tersimpan di browser.

## Memakai untuk acara sendiri

1. Ganti nama, rekening, dan teks di `undangan-nikah/index.html`. Jadwal, lokasi, dan musik ada di blok `Isi di sini`.
2. Ganti foto di `undangan-nikah/img/` dengan nama file yang sama. Gambar buram sementara (`data:image/jpeg`) di `index.html` juga perlu dibuat ulang dari foto baru.
3. Ikuti `supabase/PANDUAN.md`, lalu isi URL proyek dan publishable key di `undangan-nikah/index.html`, `buat-link-tamu.html`, dan `hosting/middleware.js`.
4. Buat kunci acak yang panjang untuk `TAMU_DB_KUNCI`. Tulis SHA-256 kunci itu di `supabase/admin-tamu.sql`, lalu jalankan SQL-nya.
5. Jalankan `siapkan-upload.ps1` dan unggah `siap-upload/` ke Vercel. Isi env `TAMU_PASSWORD` dan `TAMU_DB_KUNCI` di Vercel.

Password, kunci rahasia, dan data tamu jangan pernah ditulis di file.
