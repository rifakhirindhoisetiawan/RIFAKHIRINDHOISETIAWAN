-- Tabel PROFIL: akun private dengan ID unik + PIN.
-- Tabel DIKUNCI (tanpa policy RLS) sehingga tidak bisa dibaca/ditulis
-- langsung lewat API anon. Akses hanya lewat fungsi di bawah
-- (SECURITY DEFINER), jadi orang lain tidak bisa melihat daftar ID.
create table if not exists public.profil (
  id text primary key,
  nama text not null,
  peran text default 'user',
  pin text not null,
  catatan text,
  aktif boolean default true,
  dibuat timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.profil enable row level security;

-- Tidak ada policy = anon tidak bisa select/insert/update/delete langsung.

create or replace function public.profil_masuk(p_id text, p_pin text)
returns table (id text, nama text, peran text, catatan text)
language sql security definer set search_path = public as $$
  select p.id, p.nama, p.peran, p.catatan
  from profil p
  where upper(p.id) = upper(p_id) and p.pin = p_pin and coalesce(p.aktif, true)
$$;

create or replace function public.cek_admin(p_id text, p_pin text)
returns boolean language sql security definer set search_path = public as $$
  select exists(
    select 1 from profil
    where upper(id) = upper(p_id) and pin = p_pin and peran = 'admin' and coalesce(aktif, true)
  )
$$;

create or replace function public.profil_daftar(p_id text, p_pin text)
returns table (id text, nama text, peran text, catatan text, dibuat timestamptz)
language plpgsql security definer set search_path = public as $$
begin
  if not cek_admin(p_id, p_pin) then
    raise exception 'Bukan admin';
  end if;
  return query
    select p.id, p.nama, p.peran, p.catatan, p.dibuat from profil p order by p.dibuat asc;
end $$;

-- p_id_baru: ID pilihan sendiri (dari tombol ACAK); null = dibuat acak di sini.
drop function if exists public.profil_buat(text, text, text, text);

create or replace function public.profil_buat(p_id text, p_pin text, p_nama text, p_catatan text default null, p_id_baru text default null)
returns table (id text, pin text)
language plpgsql security definer set search_path = public as $$
declare
  v_huruf text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  v_id text;
  v_pin text;
  i int;
begin
  if not cek_admin(p_id, p_pin) then
    raise exception 'Bukan admin';
  end if;
  if p_id_baru is not null and length(trim(p_id_baru)) > 0 then
    if exists (select 1 from profil p where upper(p.id) = upper(trim(p_id_baru))) then
      raise exception 'ID sudah dipakai';
    end if;
    v_id := upper(trim(p_id_baru));
  else
    loop
      v_id := 'PRV-';
      for i in 1..8 loop
        v_id := v_id || substr(v_huruf, 1 + floor(random() * length(v_huruf))::int, 1);
        if i = 4 then v_id := v_id || '-'; end if;
      end loop;
      exit when not exists (select 1 from profil p where p.id = v_id);
    end loop;
  end if;
  v_pin := lpad((floor(random() * 1000000))::int::text, 6, '0');
  insert into profil (id, nama, peran, pin, catatan)
  values (v_id, p_nama, 'user', v_pin, p_catatan);
  return query select v_id, v_pin;
end $$;

create or replace function public.profil_hapus(p_id text, p_pin text, p_target text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not cek_admin(p_id, p_pin) then
    raise exception 'Bukan admin';
  end if;
  if upper(p_target) = upper(p_id) then
    raise exception 'Tidak bisa hapus akun sendiri';
  end if;
  delete from profil where upper(id) = upper(p_target);
end $$;

create or replace function public.profil_ubah_pin(p_id text, p_pin text, p_target text, p_pin_baru text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not cek_admin(p_id, p_pin) then
    raise exception 'Bukan admin';
  end if;
  if length(trim(p_pin_baru)) < 4 then
    raise exception 'PIN baru terlalu pendek';
  end if;
  update profil
  set pin = trim(p_pin_baru), updated_at = now()
  where upper(id) = upper(p_target);
  if not found then
    raise exception 'Akun tidak ditemukan';
  end if;
end $$;

-- ID admin pertama: GANTI dua nilai di bawah, lalu jalankan.
-- (Nilai asli jangan ditulis di repo publik ini.)
insert into public.profil (id, nama, peran, pin)
values ('GANTI_ID_ADMIN', 'Admin', 'admin', 'GANTI_PIN_ADMIN')
on conflict (id) do nothing;

-- ===== MENU PRIVATE PER AKUN =====
create table if not exists public.profil_menus (
  profil_id text not null references public.profil(id) on delete cascade,
  menu text not null,
  dibuat timestamptz default now(),
  primary key (profil_id, menu)
);
alter table public.profil_menus enable row level security;

create or replace function public.profil_menu_semua(p_id text, p_pin text)
returns table (profil_id text, menu text)
language plpgsql security definer set search_path = public as $$
begin
  if not cek_admin(p_id, p_pin) then raise exception 'Bukan admin'; end if;
  return query select m.profil_id, m.menu from profil_menus m;
end $$;

create or replace function public.profil_menu_saya(p_id text, p_pin text)
returns table (menu text)
language sql security definer set search_path = public as $$
  select m.menu
  from profil_menus m
  join profil p on p.id = m.profil_id
  where upper(p.id) = upper(p_id) and p.pin = p_pin and coalesce(p.aktif, true)
$$;

create or replace function public.profil_menu_set(p_id text, p_pin text, p_target text, p_menu text, p_pasang boolean)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not cek_admin(p_id, p_pin) then raise exception 'Bukan admin'; end if;
  if not exists (select 1 from profil where id = p_target) then raise exception 'Akun tidak ada'; end if;
  if p_pasang then
    insert into profil_menus (profil_id, menu) values (p_target, p_menu) on conflict do nothing;
  else
    delete from profil_menus where profil_id = p_target and menu = p_menu;
  end if;
end $$;

-- ===== SIARAN (pesan admin ke semua HP) =====
create table if not exists public.siaran (
  id bigint generated always as identity primary key,
  judul text not null,
  isi text,
  dibuat timestamptz default now()
);
alter table public.siaran enable row level security;

drop policy if exists siaran_baca on public.siaran;
create policy siaran_baca on public.siaran
  for select to anon, authenticated using (true);

create or replace function public.siaran_kirim(p_id text, p_pin text, p_judul text, p_isi text default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not cek_admin(p_id, p_pin) then raise exception 'Bukan admin'; end if;
  insert into siaran (judul, isi) values (p_judul, p_isi);
end $$;

-- ===== EXP PER AKUN (sinkron semua device) =====
alter table public.profil add column if not exists exp integer not null default 0;
alter table public.profil add column if not exists exp_tanggal date;

create or replace function public.profil_exp_ambil(p_id text, p_pin text)
returns integer language sql security definer set search_path = public as $$
  select coalesce((select exp from profil
    where upper(id) = upper(p_id) and pin = p_pin and coalesce(aktif, true)), 0)
$$;

-- +10 EXP sekali per tanggal (p_tanggal = tanggal lokal 'YYYY-MM-DD' dari klien).
create or replace function public.profil_exp_harian(p_id text, p_pin text, p_tanggal date)
returns integer language plpgsql security definer set search_path = public as $$
declare
  v_exp integer;
begin
  select exp into v_exp from profil
   where upper(id) = upper(p_id) and pin = p_pin and coalesce(aktif, true)
   for update;
  if not found then return null; end if;
  update profil
     set exp = coalesce(exp, 0) + 10,
         exp_tanggal = p_tanggal,
         updated_at = now()
   where upper(id) = upper(p_id) and pin = p_pin and coalesce(aktif, true)
     and (exp_tanggal is null or exp_tanggal < p_tanggal);
  select exp into v_exp from profil
   where upper(id) = upper(p_id) and pin = p_pin and coalesce(aktif, true);
  return coalesce(v_exp, 0);
end $$;

-- Merge EXP (ambil yang terbesar) untuk sinkron dari lokal/offline.
create or replace function public.profil_exp_simpan(p_id text, p_pin text, p_exp integer)
returns integer language plpgsql security definer set search_path = public as $$
declare
  v_exp integer;
begin
  update profil
     set exp = greatest(coalesce(exp, 0), greatest(0, coalesce(p_exp, 0))),
         updated_at = now()
   where upper(id) = upper(p_id) and pin = p_pin and coalesce(aktif, true);
  select exp into v_exp from profil
   where upper(id) = upper(p_id) and pin = p_pin and coalesce(aktif, true);
  return coalesce(v_exp, 0);
end $$;

-- Lihat EXP akun lain (khusus admin, untuk halaman profil/detail.html).
create or replace function public.profil_exp_lihat(p_id text, p_pin text, p_target text)
returns integer language sql security definer set search_path = public as $$
  select coalesce((select exp from profil
    where upper(id) = upper(p_target)
      and exists (select 1 from profil a
        where upper(a.id) = upper(p_id) and a.pin = p_pin
          and a.peran = 'admin' and coalesce(a.aktif, true))), 0)
$$;
