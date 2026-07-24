-- Fixes "new row violates row-level security policy" when submitting a venue
-- (venue_photos, and likely the other per-venue detail tables have the same
-- gap): these tables apparently have RLS enabled but no policy letting an
-- owner insert/read rows for their own venue. Pre-existing gap in the
-- original venue-listing feature, unrelated to the admin dashboard migration
-- — but it also blocks the admin review page from reading these tables, so
-- fixing it here too.

do $$
declare
  t text;
begin
  foreach t in array array[
    'venue_photos', 'venue_capacity', 'venue_pricing',
    'venue_fees', 'venue_availability', 'venue_amenities', 'venue_event_types'
  ]
  loop
    execute format('alter table %I enable row level security', t);

    execute format(
      'drop policy if exists "Owners and admins can view %1$s" on %1$s', t
    );
    execute format(
      $f$create policy "Owners and admins can view %1$s" on %1$s
        for select using (
          exists (select 1 from venues v where v.id = %1$s.venue_id and v.owner_id = auth.uid())
          or is_admin()
        )$f$,
      t
    );

    execute format(
      'drop policy if exists "Owners can manage their %1$s" on %1$s', t
    );
    execute format(
      $f$create policy "Owners can manage their %1$s" on %1$s
        for all using (
          exists (select 1 from venues v where v.id = %1$s.venue_id and v.owner_id = auth.uid())
        ) with check (
          exists (select 1 from venues v where v.id = %1$s.venue_id and v.owner_id = auth.uid())
        )$f$,
      t
    );
  end loop;
end $$;
