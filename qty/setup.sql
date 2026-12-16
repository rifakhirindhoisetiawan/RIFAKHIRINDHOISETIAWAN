-- Tabel QTY (berat/kuantitas item SO) + akses anon penuh.
-- Jalankan di Supabase SQL Editor.
create table if not exists public.qty_items (
  id bigint primary key,
  nama text not null,
  isi numeric default 0,
  satuan text default 'ml',
  kosong numeric default 0,
  penuh numeric default 0,
  updated_at timestamptz default now()
);

alter table public.qty_items enable row level security;

drop policy if exists qty_items_all on public.qty_items;
create policy qty_items_all on public.qty_items
  for all using (true) with check (true);
