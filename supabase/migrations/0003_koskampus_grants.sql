-- Run after 0001 + 0002. RLS still controls which rows are visible.
-- Table-level grants are required in Supabase in addition to RLS policies.

-- Public read for the kost catalog
grant select on public.campuses to anon, authenticated;
grant select on public.kosts to anon, authenticated;
grant select on public.owners to anon, authenticated;
grant select on public.reviews to anon, authenticated;

-- Authenticated app data (RLS still restricts rows)
grant select, insert, update, delete on public.profiles to authenticated;
grant select, insert, update, delete on public.owners to authenticated;
grant select, insert, update, delete on public.kosts to authenticated;
grant select, insert, delete on public.favorites to authenticated;
grant select, insert, update on public.bookings to authenticated;
grant insert, update, delete on public.reviews to authenticated;
grant select, insert on public.messages to authenticated;
grant select, update on public.notifications to authenticated;
