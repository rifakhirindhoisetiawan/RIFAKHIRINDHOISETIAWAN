-- Langganan Web Push: satu baris per HP/browser yang mengaktifkan push.
-- Jalankan di Supabase SQL Editor.
create table if not exists public.push_subscriptions (
  endpoint text primary key,
  p256dh text not null,
  auth text not null,
  dibuat timestamptz default now()
);

alter table public.push_subscriptions enable row level security;

drop policy if exists push_sub_all on public.push_subscriptions;
create policy push_sub_all on public.push_subscriptions
  for all to anon, authenticated using (true) with check (true);
