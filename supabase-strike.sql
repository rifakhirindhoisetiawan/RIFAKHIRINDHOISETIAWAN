-- Jalankan di Supabase SQL Editor > New query > Run
-- Strike harian per alamat IP (bukan per device).
create table if not exists public.strike (
  ip text primary key,
  jumlah integer not null default 1,
  pulih integer not null default 0,
  tanggal date not null default current_date,
  updated_at timestamptz not null default now()
);

-- Kalau tabel sudah ada, jalankan juga baris ini:
alter table public.strike add column if not exists pulih integer not null default 0;

alter table public.strike enable row level security;
drop policy if exists "strike_all" on public.strike;
create policy "strike_all" on public.strike
  for all to anon using (true) with check (true);
