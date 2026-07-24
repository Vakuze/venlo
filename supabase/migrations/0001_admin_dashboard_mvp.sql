-- Venlo Admin Dashboard MVP
-- Run this once in the Supabase SQL Editor (Project > SQL Editor > New query).
-- Safe to re-run: uses IF NOT EXISTS / DROP+CREATE POLICY guards throughout.

-- ─── 1. venues: new moderation columns ────────────────────────────────────────

alter table venues
  add column if not exists approved_at timestamptz,
  add column if not exists approved_by uuid references profiles(id),
  add column if not exists rejection_reason text,
  add column if not exists submitted_at timestamptz default now(),
  add column if not exists last_reviewed_at timestamptz;

-- Backfill submitted_at for existing rows from created_at
update venues set submitted_at = created_at where submitted_at is null;

-- Allow the new 'changes_requested' status.
-- CASE A (most likely): status is `text`/`varchar` with a CHECK constraint.
do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_name = 'venues' and column_name = 'status' and data_type <> 'USER-DEFINED'
  ) then
    alter table venues drop constraint if exists venues_status_check;
    alter table venues add constraint venues_status_check
      check (status in ('draft', 'pending_review', 'active', 'inactive', 'rejected', 'changes_requested'));
  end if;
end $$;

-- CASE B: status is a Postgres ENUM type (e.g. `venue_status`). Uncomment and
-- adjust the type name if the block above reports the column as USER-DEFINED:
-- alter type venue_status add value if not exists 'changes_requested';

-- ─── 2. venue_moderation_events: approval/history audit trail ─────────────────

create table if not exists venue_moderation_events (
  id uuid primary key default gen_random_uuid(),
  venue_id uuid not null references venues(id) on delete cascade,
  actor_id uuid references profiles(id),
  action text not null check (action in ('submitted', 'approved', 'changes_requested', 'rejected', 'resubmitted')),
  message text,
  created_at timestamptz not null default now()
);

create index if not exists venue_moderation_events_venue_id_idx on venue_moderation_events(venue_id);

alter table venue_moderation_events enable row level security;

drop policy if exists "Owners and admins can view moderation events" on venue_moderation_events;
create policy "Owners and admins can view moderation events" on venue_moderation_events
  for select using (
    exists (select 1 from venues v where v.id = venue_id and v.owner_id = auth.uid())
    or exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
  );

drop policy if exists "Admins can insert moderation events" on venue_moderation_events;
create policy "Admins can insert moderation events" on venue_moderation_events
  for insert with check (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
  );

drop policy if exists "Owners can log submit/resubmit events" on venue_moderation_events;
create policy "Owners can log submit/resubmit events" on venue_moderation_events
  for insert with check (
    action in ('submitted', 'resubmitted')
    and exists (select 1 from venues v where v.id = venue_id and v.owner_id = auth.uid())
  );

-- ─── 3. venue_messages: admin <-> owner chat (one thread per venue) ───────────

create table if not exists venue_messages (
  id uuid primary key default gen_random_uuid(),
  venue_id uuid not null references venues(id) on delete cascade,
  sender_id uuid not null references profiles(id),
  message text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists venue_messages_venue_id_idx on venue_messages(venue_id);

alter table venue_messages enable row level security;

drop policy if exists "Owners and admins can view venue messages" on venue_messages;
create policy "Owners and admins can view venue messages" on venue_messages
  for select using (
    exists (select 1 from venues v where v.id = venue_id and v.owner_id = auth.uid())
    or exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
  );

drop policy if exists "Owners and admins can send venue messages" on venue_messages;
create policy "Owners and admins can send venue messages" on venue_messages
  for insert with check (
    sender_id = auth.uid()
    and (
      exists (select 1 from venues v where v.id = venue_id and v.owner_id = auth.uid())
      or exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
    )
  );

drop policy if exists "Owners and admins can mark messages read" on venue_messages;
create policy "Owners and admins can mark messages read" on venue_messages
  for update using (
    exists (select 1 from venues v where v.id = venue_id and v.owner_id = auth.uid())
    or exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- Enable realtime for the chat thread
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and tablename = 'venue_messages'
  ) then
    alter publication supabase_realtime add table venue_messages;
  end if;
end $$;

-- ─── 4. venues: admin read/update policies ────────────────────────────────────

drop policy if exists "Admins can view all venues" on venues;
create policy "Admins can view all venues" on venues
  for select using (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
  );

drop policy if exists "Admins can update venues" on venues;
create policy "Admins can update venues" on venues
  for update using (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- ─── 5. profiles: admin read-all policy ───────────────────────────────────────

drop policy if exists "Admins can view all profiles" on profiles;
create policy "Admins can view all profiles" on profiles
  for select using (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- ─── 6. notifications: allow the new 'changes_requested' type ─────────────────

do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_name = 'notifications' and column_name = 'type' and data_type <> 'USER-DEFINED'
  ) then
    alter table notifications drop constraint if exists notifications_type_check;
    alter table notifications add constraint notifications_type_check
      check (type in (
        'booking_confirmed', 'booking_cancelled', 'payment_confirmed', 'new_message',
        'review_received', 'listing_approved', 'listing_rejected', 'changes_requested'
      ));
  end if;
end $$;
-- CASE B (enum type) equivalent, if needed:
-- alter type notification_type add value if not exists 'changes_requested';
