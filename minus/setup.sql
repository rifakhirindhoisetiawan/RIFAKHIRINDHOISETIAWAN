-- Jalankan di Supabase SQL Editor (SQL Editor > New query > Run)
-- Tabel catatan hutang / minus per orang.

create table if not exists public.minus (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  jumlah numeric not null default 0,
  tanggal date not null default current_date,
  keterangan text not null default '',
  lunas boolean not null default false,
  lunas_at timestamptz,
  foto_url text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Kalau tabel sudah dibuat sebelumnya, jalankan baris ini juga:
alter table public.minus add column if not exists foto_url text not null default '';

-- Waktu baris diceklis lunas (hitung mundur 3 hari terlihat semua orang, bukan per perangkat):
alter table public.minus add column if not exists lunas_at timestamptz;

alter table public.minus enable row level security;

-- Akses penuh untuk anon (sama seperti menu lain di aplikasi ini)
drop policy if exists "minus_all" on public.minus;
create policy "minus_all" on public.minus for all to anon using (true) with check (true);
