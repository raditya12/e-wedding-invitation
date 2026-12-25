-- Daftar tamu untuk dashboard /buattamu. Tempel semuanya di Supabase > SQL Editor > Run.
-- Aman dijalankan ulang: data yang sudah masuk tidak terhapus.

create table if not exists public.tamu (
  id      uuid primary key,
  nama    text not null check (char_length(btrim(nama)) between 1 and 120),
  wa      text not null default '' check (char_length(wa) <= 30),
  dikirim boolean not null default false,
  urut    bigint not null default 0
);

-- Tertutup untuk umum: tidak ada izin dan tidak ada policy.
alter table public.tamu enable row level security;
revoke all on public.tamu from public, anon, authenticated;

-- Satu-satunya pintu. Hanya jalan dengan kunci yang disimpan di server Vercel;
-- yang tertulis di sini cuma sidik jarinya (SHA-256), bukan kuncinya.
create or replace function public.admin_tamu(kunci text, aksi text, data jsonb default '[]'::jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
begin
  if encode(sha256(convert_to(coalesce(kunci, ''), 'UTF8')), 'hex') <> 'GANTI_DENGAN_SHA256_DARI_TAMU_DB_KUNCI' then
    raise exception 'ditolak' using errcode = '42501';
  end if;

  if aksi = 'simpan' then
    insert into public.tamu as t (id, nama, wa, dikirim, urut)
    select distinct on ((x->>'id')::uuid)
           (x->>'id')::uuid, left(btrim(x->>'n'), 120), left(coalesce(x->>'t', ''), 30),
           coalesce((x->>'s')::int, 0) = 1, coalesce((x->>'u')::bigint, 0)
    from jsonb_array_elements(data) x
    where btrim(coalesce(x->>'n', '')) <> ''
    on conflict (id) do update
      set nama = excluded.nama, wa = excluded.wa, dikirim = excluded.dikirim;
  elsif aksi = 'hapus' then
    delete from public.tamu where id in (select (jsonb_array_elements_text(data))::uuid);
  elsif aksi <> 'baca' then
    raise exception 'aksi tidak dikenal';
  end if;

  return jsonb_build_object(
    'tamu', (select coalesce(jsonb_agg(jsonb_build_object(
               'id', id, 'n', nama, 't', wa, 's', dikirim::int, 'u', urut) order by urut, id), '[]'::jsonb)
             from public.tamu),
    'orang', (select coalesce(sum(guests), 0) from public.wishes where status = 'Hadir' and not hidden)
  );
end
$$;

revoke all on function public.admin_tamu(text, text, jsonb) from public, authenticated;
grant execute on function public.admin_tamu(text, text, jsonb) to anon;
