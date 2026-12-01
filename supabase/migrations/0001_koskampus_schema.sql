-- KOSKAMPUS - Supabase / PostgreSQL schema
-- Bojonegoro-only kost platform with profiles, campuses, listings, bookings, reviews, chat, notifications.
-- Apply with `supabase db push` or paste into Supabase Dashboard > SQL Editor.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Campuses: 13 perguruan tinggi di Kabupaten Bojonegoro
-- ---------------------------------------------------------------------------
create table if not exists public.campuses (
  id text primary key,
  name text not null unique,
  short_name text not null,
  city text not null,
  address text not null,
  lat double precision not null,
  lng double precision not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Profiles: syncs with Supabase Auth users
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  email text,
  phone text,
  role text not null default 'pencari' check (role in ('pencari', 'pemilik', 'admin')),
  campus_id text references public.campuses(id) on delete set null,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Owners: kost owner details; profile_id links owner to a Supabase Auth user
-- ---------------------------------------------------------------------------
create table if not exists public.owners (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete set null,
  name text not null,
  phone text,
  color text,
  since integer check (since is null or since between 1900 and 2100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Kosts / listings
-- JSONB arrays keep the web app simple while still storing valid relational JSON.
-- lat/lng are the kost coordinates; campus_id links to nearest campus.
-- ---------------------------------------------------------------------------
create table if not exists public.kosts (
  id text primary key,
  owner_id uuid references public.owners(id) on delete set null,
  name text not null,
  type text not null check (type in ('Putri', 'Putra', 'Campur', 'Apartemen')),
  city text not null check (
    city in ('Bojonegoro Kota', 'Dander', 'Kepuhkembeng', 'Kalitidu', 'Kapas', 'Sumberejo', 'Malo', 'Trucuk')
  ),
  area text,
  address text not null,
  price integer not null check (price >= 0),
  rating numeric(2,1) not null default 4.0 check (rating >= 0 and rating <= 5),
  reviews integer not null default 0 check (reviews >= 0),
  size text,
  available integer not null default 0 check (available >= 0),
  distance text,
  landmark text,
  campus_id text references public.campuses(id) on delete set null,
  description text,
  facilities jsonb not null default '[]'::jsonb,
  rules jsonb not null default '[]'::jsonb,
  badges jsonb not null default '[]'::jsonb,
  images jsonb not null default '[]'::jsonb,
  lat double precision not null,
  lng double precision not null,
  status text not null default 'draft' check (status in ('draft', 'pending', 'verified', 'rejected', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint kosts_bojonegoro_only check (
    -- kost itself must be in Bojonegoro; campus addresses live in public.campuses
    city <> ''
  )
);

-- ---------------------------------------------------------------------------
-- Favorites
-- ---------------------------------------------------------------------------
create table if not exists public.favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  kost_id text not null references public.kosts(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, kost_id)
);

-- ---------------------------------------------------------------------------
-- Bookings
-- ---------------------------------------------------------------------------
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kost_id text not null references public.kosts(id) on delete cascade,
  owner_id uuid references public.owners(id) on delete set null,
  check_in date not null,
  duration_months integer not null check (duration_months in (1, 3, 6, 12)),
  payment_method text not null check (payment_method in ('Transfer Bank', 'KOSKAMPUS Pay', 'Tunai di Lokasi')),
  price_per_month integer not null check (price_per_month >= 0),
  total_price integer not null check (total_price >= 0),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'cancelled', 'completed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Reviews
-- ---------------------------------------------------------------------------
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  kost_id text not null references public.kosts(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  name text not null,
  initials text,
  rating integer not null check (rating between 1 and 5),
  body text not null,
  visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Messages / chat
-- ---------------------------------------------------------------------------
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  kost_id text not null references public.kosts(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  owner_id uuid references public.owners(id) on delete set null,
  sender text not null check (sender in ('user', 'owner', 'admin')),
  body text not null,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Notifications
-- ---------------------------------------------------------------------------
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  body text,
  type text not null default 'info',
  read boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------
create index if not exists kosts_campus_id_idx on public.kosts(campus_id);
create index if not exists kosts_city_idx on public.kosts(city);
create index if not exists kosts_status_idx on public.kosts(status);
create index if not exists kosts_price_idx on public.kosts(price);
create index if not exists kosts_rating_idx on public.kosts(rating desc);
create index if not exists kosts_owner_id_idx on public.kosts(owner_id);
create index if not exists kosts_lat_lng_idx on public.kosts(lat, lng);
create index if not exists favorites_user_idx on public.favorites(user_id);
create index if not exists bookings_user_idx on public.bookings(user_id);
create index if not exists bookings_kost_idx on public.bookings(kost_id);
create index if not exists bookings_status_idx on public.bookings(status);
create index if not exists reviews_kost_idx on public.reviews(kost_id);
create index if not exists reviews_visible_idx on public.reviews(visible);
create index if not exists messages_kost_idx on public.messages(kost_id);
create index if not exists messages_created_idx on public.messages(created_at);
create index if not exists notifications_user_idx on public.notifications(user_id);
create index if not exists notifications_unread_idx on public.notifications(user_id, read);

-- ---------------------------------------------------------------------------
-- updated_at trigger
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists campuses_set_updated_at on public.campuses;
create trigger campuses_set_updated_at before update on public.campuses
for each row execute function public.set_updated_at();

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists owners_set_updated_at on public.owners;
create trigger owners_set_updated_at before update on public.owners
for each row execute function public.set_updated_at();

drop trigger if exists kosts_set_updated_at on public.kosts;
create trigger kosts_set_updated_at before update on public.kosts
for each row execute function public.set_updated_at();

drop trigger if exists bookings_set_updated_at on public.bookings;
create trigger bookings_set_updated_at before update on public.bookings
for each row execute function public.set_updated_at();

drop trigger if exists reviews_set_updated_at on public.reviews;
create trigger reviews_set_updated_at before update on public.reviews
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Admin helper
-- ---------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.campuses enable row level security;
alter table public.profiles enable row level security;
alter table public.owners enable row level security;
alter table public.kosts enable row level security;
alter table public.favorites enable row level security;
alter table public.bookings enable row level security;
alter table public.reviews enable row level security;
alter table public.messages enable row level security;
alter table public.notifications enable row level security;

-- Campuses: public read, admin manage
drop policy if exists campuses_public_read on public.campuses;
create policy campuses_public_read on public.campuses
for select to anon, authenticated using (true);

drop policy if exists campuses_admin_all on public.campuses;
create policy campuses_admin_all on public.campuses
for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Profiles: own read/write, admin read/update. Prevent self role escalation.
drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own on public.profiles
for select to authenticated using (auth.uid() = id);

drop policy if exists profiles_insert_own on public.profiles;
create policy profiles_insert_own on public.profiles
for insert to authenticated with check (auth.uid() = id and role = 'pencari');

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles
for update to authenticated
using (auth.uid() = id)
with check (
  auth.uid() = id
  and role = (select p.role from public.profiles p where p.id = auth.uid())
);

drop policy if exists profiles_admin_read on public.profiles;
create policy profiles_admin_read on public.profiles
for select to authenticated using (public.is_admin());

drop policy if exists profiles_admin_update on public.profiles;
create policy profiles_admin_update on public.profiles
for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- Owners: public read owner business info, owner self-manage, admin all
drop policy if exists owners_public_read on public.owners;
create policy owners_public_read on public.owners
for select to anon, authenticated using (true);

drop policy if exists owners_self_insert on public.owners;
create policy owners_self_insert on public.owners
for insert to authenticated with check (profile_id = auth.uid());

drop policy if exists owners_self_update on public.owners;
create policy owners_self_update on public.owners
for update to authenticated
using (profile_id = auth.uid())
with check (profile_id = auth.uid());

drop policy if exists owners_admin_all on public.owners;
create policy owners_admin_all on public.owners
for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Kosts: verified public read; owner manage own; admin all
drop policy if exists kosts_public_read_verified on public.kosts;
create policy kosts_public_read_verified on public.kosts
for select to anon, authenticated using (status = 'verified');

drop policy if exists kosts_owner_read on public.kosts;
create policy kosts_owner_read on public.kosts
for select to authenticated
using (
  owner_id in (select o.id from public.owners o where o.profile_id = auth.uid())
);

drop policy if exists kosts_owner_insert on public.kosts;
create policy kosts_owner_insert on public.kosts
for insert to authenticated
with check (
  owner_id in (select o.id from public.owners o where o.profile_id = auth.uid())
  and status in ('draft', 'pending')
);

drop policy if exists kosts_owner_update on public.kosts;
create policy kosts_owner_update on public.kosts
for update to authenticated
using (owner_id in (select o.id from public.owners o where o.profile_id = auth.uid()))
with check (owner_id in (select o.id from public.owners o where o.profile_id = auth.uid()));

drop policy if exists kosts_admin_all on public.kosts;
create policy kosts_admin_all on public.kosts
for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Favorites: own only
drop policy if exists favorites_own_all on public.favorites;
create policy favorites_own_all on public.favorites
for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Bookings: own read/create/cancel; kost owner read/update; admin all
drop policy if exists bookings_user_read on public.bookings;
create policy bookings_user_read on public.bookings
for select to authenticated using (auth.uid() = user_id);

drop policy if exists bookings_user_insert on public.bookings;
create policy bookings_user_insert on public.bookings
for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists bookings_user_cancel on public.bookings;
create policy bookings_user_cancel on public.bookings
for update to authenticated
using (auth.uid() = user_id and status = 'pending')
with check (auth.uid() = user_id and status in ('pending', 'cancelled'));

drop policy if exists bookings_owner_read on public.bookings;
create policy bookings_owner_read on public.bookings
for select to authenticated
using (
  kost_id in (
    select k.id from public.kosts k
    where k.owner_id in (select o.id from public.owners o where o.profile_id = auth.uid())
  )
);

drop policy if exists bookings_owner_update on public.bookings;
create policy bookings_owner_update on public.bookings
for update to authenticated
using (
  kost_id in (
    select k.id from public.kosts k
    where k.owner_id in (select o.id from public.owners o where o.profile_id = auth.uid())
  )
)
with check (
  kost_id in (
    select k.id from public.kosts k
    where k.owner_id in (select o.id from public.owners o where o.profile_id = auth.uid())
  )
);

drop policy if exists bookings_admin_all on public.bookings;
create policy bookings_admin_all on public.bookings
for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Reviews: public read visible, authenticated create own, own update/delete, admin
drop policy if exists reviews_public_read on public.reviews;
create policy reviews_public_read on public.reviews
for select to anon, authenticated using (visible = true);

drop policy if exists reviews_user_insert on public.reviews;
create policy reviews_user_insert on public.reviews
for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists reviews_user_update on public.reviews;
create policy reviews_user_update on public.reviews
for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists reviews_user_delete on public.reviews;
create policy reviews_user_delete on public.reviews
for delete to authenticated using (auth.uid() = user_id);

drop policy if exists reviews_admin_all on public.reviews;
create policy reviews_admin_all on public.reviews
for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Messages: participants only. Simple owner/user check.
drop policy if exists messages_participants_read on public.messages;
create policy messages_participants_read on public.messages
for select to authenticated
using (
  auth.uid() = user_id
  or owner_id in (select o.id from public.owners o where o.profile_id = auth.uid())
  or public.is_admin()
);

drop policy if exists messages_user_insert on public.messages;
create policy messages_user_insert on public.messages
for insert to authenticated
with check (
  auth.uid() = user_id
  or owner_id in (select o.id from public.owners o where o.profile_id = auth.uid())
  or public.is_admin()
);

drop policy if exists messages_admin_all on public.messages;
create policy messages_admin_all on public.messages
for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Notifications: own only
drop policy if exists notifications_own_read on public.notifications;
create policy notifications_own_read on public.notifications
for select to authenticated using (auth.uid() = user_id);

drop policy if exists notifications_own_update on public.notifications;
create policy notifications_own_update on public.notifications
for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists notifications_admin_all on public.notifications;
create policy notifications_admin_all on public.notifications
for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Create profile automatically on Supabase Auth signup
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'name', new.raw_user_meta_data ->> 'full_name', new.email),
    new.email,
    'pencari'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();
