-- Tabel PROFIL (akun private dengan ID unik) + akses anon penuh.
-- Jalankan di Supabase SQL Editor.
create table if not exists public.profil (
  id text primary key,
  nama text not null,
  peran text default 'user',
  catatan text,
  aktif boolean default true,
  dibuat timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.profil enable row level security;

drop policy if exists profil_all on public.profil;
create policy profil_all on public.profil
  for all using (true) with check (true);

-- ID admin pertama (ganti sesukamu; dipakai untuk masuk & membuat akun lain).
insert into public.profil (id, nama, peran)
values ('ADMIN', 'Admin', 'admin')
on conflict (id) do nothing;
