-- Jalankan di Supabase SQL Editor > New query > Run
create table if not exists public.task (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  frekuensi text not null default 'harian',
  selesai boolean not null default false,
  foto_url text not null default '',
  selesai_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.task enable row level security;
drop policy if exists "task_all" on public.task;
create policy "task_all" on public.task for all to anon using (true) with check (true);
