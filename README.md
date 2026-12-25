# Undangan Pernikahan Digital Tema Adat Solo

Website undangan pernikahan dengan nama tamu per link, konfirmasi kehadiran, dan dashboard untuk mengelola tamu.
Dibuat dengan HTML, CSS, dan JavaScript tanpa framework, database Supabase, dan hosting Vercel.

> Nama, foto, tanggal, lokasi, dan nomor rekening di repo ini adalah **data contoh**.

| Sampul | Konfirmasi | Dashboard | Daftar tamu |
|---|---|---|---|
| <img src="panduan/img/sampul.jpg" width="190" alt="Sampul undangan"> | <img src="panduan/img/form.jpg" width="190" alt="Form konfirmasi kehadiran"> | <img src="panduan/img/rekap.jpg" width="190" alt="Kartu rekap kehadiran"> | <img src="panduan/img/daftar.jpg" width="190" alt="Daftar tamu dan statusnya"> |

---

## Fitur

**Undangan** (`/`)

| Fitur | Keterangan |
|---|---|
| Nama tamu | Diambil dari link, `/?to=Bapak%20Ahmad` |
| Sampul | Tirai bergambar gunungan yang terbelah saat dibuka |
| Info acara | Jadwal, hitung mundur, kalender, Google Calendar, dan peta |
| Galeri | 4 foto dengan mode perbesar |
| Konfirmasi | Status hadir, jumlah tamu, dan ucapan |
| Kado | Nomor rekening dengan tombol salin |
| Musik | Bisa dimatikan, berhenti saat pindah aplikasi |

**Dashboard** (`/buattamu`, dikunci password)

| Fitur | Keterangan |
|---|---|
| Rekap | Total orang hadir, konfirmasi hadir, tidak bisa hadir, belum pasti |
| Tambah tamu | Satu per satu, banyak baris, tempel dari Excel, atau dari kontak HP |
| Kirim undangan | Membuka WhatsApp dengan pesan dan link yang sudah terisi |
| Status tamu | Belum dikirim, menunggu jawaban, hadir, tidak bisa hadir, belum pasti |
| Export | Download `.xlsx` |

---

## Alur

```
Pengelola                               Tamu
   │                                      │
   ├─ login di /buattamu                  │
   ├─ tambah nama + nomor WA              │
   ├─ Kirim WA ── link /?to=Nama ───────► ├─ buka undangan
   │                                      └─ isi konfirmasi
   │                                              │
   └─ lihat rekap ◄── tabel wishes (Supabase) ◄───┘
```

Akses data dashboard:

```
Browser
   │
   ├─ middleware.js (Vercel)       cek password
   ├─ fungsi admin_tamu (Supabase) cek kunci
   └─ tabel tamu
```

---

## Struktur

```
├── undangan-nikah/
│   ├── index.html          halaman undangan
│   └── img/                foto
├── buat-link-tamu.html     dashboard tamu
├── hosting/
│   ├── middleware.js       login dan penghubung ke database
│   └── 404.html
├── supabase/
│   ├── setup.sql           tabel ucapan dan konfirmasi
│   ├── admin-tamu.sql      tabel tamu dan fungsi admin
│   └── PANDUAN.md
├── panduan/                buku panduan pengelola (HTML dan PDF)
└── siapkan-upload.ps1      menyusun folder siap-upload/
```

---

## Database

| Tabel | Kolom utama | Akses publik |
|---|---|---|
| `wishes` | `name`, `status`, `guests`, `msg`, `hidden` | Baca dan tambah. `guests` dan `hidden` tidak bisa dibaca |
| `tamu` | `nama`, `wa`, `dikirim` | Tidak ada, hanya lewat fungsi `admin_tamu` |

---

## Menjalankan di Lokal

1. Clone repo ini.
2. Buka `undangan-nikah/index.html` di browser.
3. Tambahkan `?to=Nama` di akhir alamat untuk mencoba nama tamu.

Tanpa Supabase, ucapan hanya tersimpan di browser. Dashboard baru tersambung ke database setelah di-deploy.

---

## Deploy

**1. Isi undangan**

| Yang diganti | Lokasi |
|---|---|
| Jadwal, lokasi, musik | `EVENTS`, `PLACE`, `ADDRESS`, `MAP`, `PIN`, `MUSIC_SRC` di `undangan-nikah/index.html` |
| Nama dan rekening | HTML di `undangan-nikah/index.html` |
| Foto | `undangan-nikah/img/`, nama file tetap |
| Pesan WhatsApp dan domain | Variabel `def` di `buat-link-tamu.html` |

**2. Database**

1. Buat proyek di Supabase, lalu jalankan `setup.sql` di SQL Editor.
2. Buat kunci admin dan hash-nya:

   ```bash
   KUNCI=$(openssl rand -hex 32)
   echo "$KUNCI"                          # untuk TAMU_DB_KUNCI
   printf '%s' "$KUNCI" | sha256sum       # untuk admin-tamu.sql
   ```

3. Ganti `GANTI_DENGAN_SHA256_DARI_TAMU_DB_KUNCI` di `admin-tamu.sql` dengan hash tersebut, lalu jalankan.
4. Isi URL proyek dan publishable key di `undangan-nikah/index.html`, `buat-link-tamu.html`, dan `hosting/middleware.js`.

**3. Hosting**

1. Jalankan `siapkan-upload.ps1` di PowerShell.
2. Buat proyek Vercel dan isi environment variable:

   | Variable | Isi |
   |---|---|
   | `TAMU_PASSWORD` | Password dashboard, huruf kecil semua |
   | `TAMU_DB_KUNCI` | Kunci admin dari langkah database |

3. Deploy folder `siap-upload/`:

   ```bash
   cd siap-upload
   vercel deploy --prod
   ```

---

## Catatan Teknis

- **Publishable key boleh terlihat di browser.** Aksesnya dibatasi Row Level Security dan izin per kolom. Kunci `service_role` tidak dipakai.
- **Jawaban dicocokkan dengan daftar tamu lewat nama**, tanpa membedakan huruf besar, kecil, dan tanda baca.
- **Daftar tamu disalin ke `localStorage`.** Perubahan saat koneksi putus dikirim ulang ketika dashboard diperbarui.
- **File Excel dibuat di browser** tanpa library. Nomor disimpan sebagai teks supaya angka 0 di depan tidak hilang.
- **Animasi mati** jika perangkat memakai `prefers-reduced-motion`.
- **Foto di dalam bingkai punya versi buram base64** di `index.html`. Buat ulang jika fotonya diganti.

---

## Keterbatasan

- Tamu yang mengirim konfirmasi dua kali dihitung dua kali.
- Jawaban tidak tersambung ke daftar tamu jika tamu mengganti namanya di form.
- Menyembunyikan ucapan harus lewat Supabase, kolom `hidden`.
- Pesan WhatsApp dikirim satu per satu.
- Teks pesan yang diubah di dashboard hanya tersimpan di browser itu.
