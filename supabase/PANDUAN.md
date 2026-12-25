# Setup ucapan tamu (Supabase)

Sekitar 10 menit, gratis, cukup sekali. Nama menu di Supabase bisa sedikit berbeda.

1. Buka https://supabase.com, daftar, lalu buat **New project**.
   Region: Singapore (Southeast Asia). Simpan database password; undangan tidak membutuhkannya.
2. Buka **SQL Editor**, tempel seluruh isi `setup.sql`, klik **Run**. Hasil yang benar: "Success. No rows returned".
3. Buka **Project Settings > API Keys** (atau tombol **Connect**), lalu salin:
   - Project URL, bentuknya `https://xxxx.supabase.co`
   - Publishable key (`sb_publishable_...`) atau anon key (`eyJ...`)
4. Isi keduanya di `undangan-nikah/index.html`, blok `Isi di sini`: `SUPABASE_URL` dan `SUPABASE_KEY`.

Kedua nilai itu memang boleh terlihat publik. **Jangan pernah** memakai atau membagikan
`service_role` / `sb_secret_...`, karena kunci itu membuka semua data.

## Melihat siapa yang hadir
**Table Editor > wishes** menampilkan semua kiriman, termasuk jumlah tamu (`guests`).
Untuk rekap, jalankan di SQL Editor:

```sql
select status, count(*) as kiriman, sum(guests) as jumlah_tamu
from public.wishes group by status;
```

Tamu yang mengirim dua kali dihitung dua kali. Hapus baris gandanya di Table Editor.

## Ucapan yang tidak pantas
Di Table Editor, ubah `hidden` menjadi `true` (disembunyikan) atau hapus barisnya.
Siapa pun yang punya link bisa mengirim ucapan, jadi cek sesekali.

## Penting
Proyek gratis dapat dijeda setelah sekitar seminggu tanpa aktivitas. Cek dasbor sebelum undangan
disebar dan menjelang hari H. Kalau statusnya paused, klik **Restore / Resume**.
