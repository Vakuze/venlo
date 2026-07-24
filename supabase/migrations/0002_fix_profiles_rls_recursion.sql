-- Fixes "infinite recursion detected in policy for relation profiles".
-- Cause: the "Admins can view all profiles" policy in 0001 queries `profiles`
-- from within a policy defined ON `profiles`, which re-triggers the same
-- policy set recursively. This affects EVERY query against `profiles`,
-- including the plain "get my own role" lookup used throughout the app
-- (middleware, host/page.tsx, admin/layout.tsx, etc.) — so it silently broke
-- role checks everywhere, not just the new admin views.
--
-- Fix: a SECURITY DEFINER function bypasses RLS for its own internal query
-- (it runs as the function owner, not the calling user), so checking admin
-- status this way never re-enters the `profiles` policy set.

create or replace function is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from profiles where id = auth.uid() and role = 'admin'
  );
$$;

-- Re-create the profiles policy using the helper (fixes the recursion)
drop policy if exists "Admins can view all profiles" on profiles;
create policy "Admins can view all profiles" on profiles
  for select using (is_admin());

-- Not strictly required (these policies are on other tables, so they were
-- never recursive), but switching them to the same helper keeps one
-- consistent pattern and avoids re-running the same inline subquery.
drop policy if exists "Admins can view all venues" on venues;
create policy "Admins can view all venues" on venues
  for select using (is_admin());

drop policy if exists "Admins can update venues" on venues;
create policy "Admins can update venues" on venues
  for update using (is_admin());

drop policy if exists "Owners and admins can view moderation events" on venue_moderation_events;
create policy "Owners and admins can view moderation events" on venue_moderation_events
  for select using (
    exists (select 1 from venues v where v.id = venue_id and v.owner_id = auth.uid())
    or is_admin()
  );

drop policy if exists "Admins can insert moderation events" on venue_moderation_events;
create policy "Admins can insert moderation events" on venue_moderation_events
  for insert with check (is_admin());

drop policy if exists "Owners and admins can view venue messages" on venue_messages;
create policy "Owners and admins can view venue messages" on venue_messages
  for select using (
    exists (select 1 from venues v where v.id = venue_id and v.owner_id = auth.uid())
    or is_admin()
  );

drop policy if exists "Owners and admins can send venue messages" on venue_messages;
create policy "Owners and admins can send venue messages" on venue_messages
  for insert with check (
    sender_id = auth.uid()
    and (
      exists (select 1 from venues v where v.id = venue_id and v.owner_id = auth.uid())
      or is_admin()
    )
  );

drop policy if exists "Owners and admins can mark messages read" on venue_messages;
create policy "Owners and admins can mark messages read" on venue_messages
  for update using (
    exists (select 1 from venues v where v.id = venue_id and v.owner_id = auth.uid())
    or is_admin()
  );
