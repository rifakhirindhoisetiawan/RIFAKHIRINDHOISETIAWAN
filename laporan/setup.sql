-- Tabel LAPORAN (teks laporan tersimpan) + akses anon penuh.
-- Jalankan di Supabase SQL Editor.
create table if not exists public.laporan_reports (
  id bigint primary key,
  teks text not null,
  dibuat timestamptz default now()
);

alter table public.laporan_reports enable row level security;

drop policy if exists laporan_reports_all on public.laporan_reports;
create policy laporan_reports_all on public.laporan_reports
  for all using (true) with check (true);
