import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { VenueReviewClient } from './venue-review-client'

export default async function VenueReviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) notFound()

  const { data: venue } = await supabase
    .from('venues')
    .select(`
      *,
      owner:profiles!owner_id(id, full_name, avatar_url, phone),
      photos:venue_photos(id, url, is_primary, display_order),
      capacity:venue_capacity(min_guests, max_guests, standing_capacity, seated_capacity),
      pricing:venue_pricing(id, pricing_type, amount, currency, label, duration_hours),
      fees:venue_fees(id, fee_type, label, amount, is_percentage, is_refundable),
      availability:venue_availability(day_of_week, open_time, close_time, is_available),
      venue_amenities(amenity:amenities(id, name, icon)),
      venue_event_types(event_type:event_types(id, name))
    `)
    .eq('id', id)
    .single()

  if (!venue) notFound()

  const { data: events } = await supabase
    .from('venue_moderation_events')
    .select('id, action, message, created_at, actor:profiles!actor_id(full_name)')
    .eq('venue_id', id)
    .order('created_at', { ascending: true })

  const { data: messages } = await supabase
    .from('venue_messages')
    .select('id, venue_id, sender_id, message, read_at, created_at, sender:profiles!sender_id(full_name, role)')
    .eq('venue_id', id)
    .order('created_at', { ascending: true })

  return (
    <VenueReviewClient
      venue={venue}
      events={events ?? []}
      initialMessages={messages ?? []}
      currentUserId={user.id}
    />
  )
}
