-- Daftar file yang dikirim ke Telegram (metadata saja; file-nya di Telegram).
-- Jalankan di Supabase SQL Editor.
create table if not exists public.telegram_files (
  id bigint primary key,
  nama text not null,
  ukuran bigint,
  jenis text,
  file_id text,
  message_id bigint,
  chat_id text,
  dibuat timestamptz default now()
);

alter table public.telegram_files enable row level security;

drop policy if exists telegram_files_all on public.telegram_files;
create policy telegram_files_all on public.telegram_files
  for all using (true) with check (true);
