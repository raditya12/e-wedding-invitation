-- Ucapan dan konfirmasi hadir. Tempel semuanya di Supabase > SQL Editor > Run.
-- Aman dijalankan ulang: data yang sudah masuk tidak terhapus.

create table if not exists public.wishes (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name       text not null check (char_length(btrim(name)) between 1 and 60),
  status     text not null check (status in ('Hadir', 'Tidak bisa hadir', 'Belum pasti')),
  guests     smallint not null,
  msg        text not null check (char_length(btrim(msg)) between 1 and 400),
  hidden     boolean not null default false,   -- centang untuk menyembunyikan ucapan
  constraint guests_ok check (
    (status = 'Tidak bisa hadir' and guests = 0) or
    (status <> 'Tidak bisa hadir' and guests between 1 and 10)
  )
);

alter table public.wishes enable row level security;

-- Tamu hanya boleh membaca ucapan dan menambah ucapan baru.
-- Kolom guests dan hidden sengaja tidak bisa dibaca dari undangan.
revoke all on public.wishes from anon, authenticated;
grant select (id, created_at, name, status, msg) on public.wishes to anon;
grant insert (name, status, guests, msg) on public.wishes to anon;

drop policy if exists "tamu membaca ucapan" on public.wishes;
create policy "tamu membaca ucapan" on public.wishes
  for select to anon using (not hidden);

drop policy if exists "tamu mengirim ucapan" on public.wishes;
create policy "tamu mengirim ucapan" on public.wishes
  for insert to anon with check (not hidden);
