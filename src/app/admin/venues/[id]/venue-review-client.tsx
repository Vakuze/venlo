'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ChevronLeft, MapPin, Users, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { VenueStatusBadge } from '@/components/venue-status-badge'
import { ListingHistory, type ModerationEventRow } from '@/components/admin/listing-history'
import { VenueConversation, type VenueMessageRow } from '@/components/venue-conversation'
import { createClient } from '@/lib/supabase/client'
import type { Venue } from '@/lib/types'

type Maybe<T> = T | T[] | null
const one = <T,>(v: Maybe<T>): T | null => (Array.isArray(v) ? v[0] ?? null : v)

interface VenueDetail extends Venue {
  owner: Maybe<{ id: string; full_name: string | null; avatar_url: string | null; phone: string | null }>
  photos: { id: string; url: string; is_primary: boolean; display_order: number }[]
  capacity: Maybe<{ min_guests: number; max_guests: number; standing_capacity: number | null; seated_capacity: number | null }>
  pricing: { id: string; pricing_type: string; amount: number; currency: string; label: string | null; duration_hours: number | null }[]
  fees: { id: string; fee_type: string; label: string | null; amount: number; is_percentage: boolean; is_refundable: boolean }[]
  availability: { day_of_week: number; open_time: string; close_time: string; is_available: boolean }[]
  venue_amenities: { amenity: Maybe<{ id: string; name: string; icon: string | null }> }[]
  venue_event_types: { event_type: Maybe<{ id: string; name: string }> }[]
}

const DAY_LABELS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <h2 className="text-sm font-semibold text-gray-900 mb-4">{title}</h2>
      {children}
    </div>
  )
}

export function VenueReviewClient({
  venue,
  events,
  initialMessages,
  currentUserId,
}: {
  venue: VenueDetail
  events: ModerationEventRow[]
  initialMessages: VenueMessageRow[]
  currentUserId: string
}) {
  const router = useRouter()
  const [dialog, setDialog] = useState<'approve' | 'changes' | 'reject' | null>(null)
  const [reason, setReason] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const owner = one(venue.owner)
  const capacity = one(venue.capacity)
  const photos = [...venue.photos].sort((a, b) => a.display_order - b.display_order)
  const amenities = venue.venue_amenities.map((v) => one(v.amenity)).filter(Boolean)
  const eventTypes = venue.venue_event_types.map((v) => one(v.event_type)).filter(Boolean)
  const availability = [...venue.availability]
    .filter((a) => a.is_available)
    .sort((a, b) => a.day_of_week - b.day_of_week)

  async function handleAction(action: 'approved' | 'changes_requested' | 'rejected') {
    setSubmitting(true)
    const supabase = createClient()

    const statusMap = { approved: 'active', changes_requested: 'changes_requested', rejected: 'rejected' } as const
    const updatePayload: Record<string, unknown> = {
      status: statusMap[action],
      last_reviewed_at: new Date().toISOString(),
    }
    if (action === 'approved') {
      updatePayload.approved_at = new Date().toISOString()
      updatePayload.approved_by = currentUserId
    }
    if (action === 'rejected') {
      updatePayload.rejection_reason = reason.trim()
    }

    const { error: venueError } = await supabase.from('venues').update(updatePayload).eq('id', venue.id)

    if (!venueError) {
      await supabase.from('venue_moderation_events').insert({
        venue_id: venue.id,
        actor_id: currentUserId,
        action,
        message: action === 'approved' ? null : reason.trim() || null,
      })

      if (owner) {
        const notificationCopy = {
          approved: { type: 'listing_approved', title: 'Your venue was approved', body: `${venue.name} is now live on Venlo.` },
          changes_requested: { type: 'changes_requested', title: 'Changes requested for your venue', body: reason.trim() },
          rejected: { type: 'listing_rejected', title: 'Your venue listing was rejected', body: reason.trim() },
        }[action]
        await supabase.from('notifications').insert({
          user_id: owner.id,
          type: notificationCopy.type,
          title: notificationCopy.title,
          body: notificationCopy.body,
          data: { venue_id: venue.id },
        })
      }
    }

    setSubmitting(false)
    setDialog(null)
    setReason('')
    router.refresh()
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link href="/admin" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-6">
        <ChevronLeft className="h-4 w-4" /> Back to dashboard
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-3 mb-8">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{venue.name}</h1>
            <VenueStatusBadge status={venue.status} />
          </div>
          <p className="mt-1 text-sm text-gray-500 flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {[venue.suburb, venue.city, venue.region].filter(Boolean).join(', ')}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {photos.length > 0 && (
            <Section title="Photos">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {photos.map((photo) => (
                  <div key={photo.id} className="relative aspect-square rounded-xl overflow-hidden bg-gray-100">
                    <Image src={photo.url} alt={venue.name} fill className="object-cover" unoptimized />
                  </div>
                ))}
              </div>
            </Section>
          )}

          <Section title="Description">
            <p className="text-sm text-gray-600 whitespace-pre-wrap">{venue.description || 'No description provided.'}</p>
          </Section>

          <Section title="Address">
            <p className="text-sm text-gray-600">
              {venue.address}
              {venue.suburb ? `, ${venue.suburb}` : ''}, {venue.city}
              {venue.region ? `, ${venue.region}` : ''}, {venue.country}
            </p>
          </Section>

          <Section title="Capacity">
            {capacity ? (
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-gray-400" /> {capacity.min_guests}–{capacity.max_guests} guests</span>
                {capacity.standing_capacity && <span>Standing: {capacity.standing_capacity}</span>}
                {capacity.seated_capacity && <span>Seated: {capacity.seated_capacity}</span>}
              </div>
            ) : (
              <p className="text-sm text-gray-400">Not specified.</p>
            )}
          </Section>

          <Section title="Amenities">
            {amenities.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {amenities.map((a) => (
                  <span key={a!.id} className="text-xs font-medium bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full">{a!.name}</span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400">None selected.</p>
            )}
            {eventTypes.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {eventTypes.map((e) => (
                  <span key={e!.id} className="text-xs font-medium bg-[#452dfa]/10 text-[#452dfa] px-2.5 py-1 rounded-full">{e!.name}</span>
                ))}
              </div>
            )}
          </Section>

          <Section title="Pricing">
            {venue.pricing.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {venue.pricing.map((p) => (
                  <div key={p.id} className="flex justify-between py-2 text-sm">
                    <span className="text-gray-500">{p.label ?? p.pricing_type}</span>
                    <span className="font-medium text-gray-900">{p.currency} ${p.amount.toFixed(2)}{p.pricing_type === 'hourly' ? '/hr' : ''}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400">No pricing set.</p>
            )}
            {venue.fees.length > 0 && (
              <div className="divide-y divide-gray-100 mt-3 border-t border-gray-100 pt-1">
                {venue.fees.map((f) => (
                  <div key={f.id} className="flex justify-between py-2 text-sm">
                    <span className="text-gray-500">{f.label ?? f.fee_type} {f.is_refundable ? '(refundable)' : ''}</span>
                    <span className="font-medium text-gray-900">{f.is_percentage ? `${f.amount}%` : `$${f.amount.toFixed(2)}`}</span>
                  </div>
                ))}
              </div>
            )}
          </Section>

          <Section title="Rules & policies">
            <p className="text-sm text-gray-600 whitespace-pre-wrap mb-3">{venue.house_rules || 'No house rules provided.'}</p>
            <div className="text-sm text-gray-500 space-y-1">
              <p>Cancellation policy: <span className="text-gray-900 font-medium">{venue.cancellation_policy}</span></p>
              <p>Instant booking: <span className="text-gray-900 font-medium">{venue.instant_booking ? 'Enabled' : 'Disabled'}</span></p>
              <p>Min booking: <span className="text-gray-900 font-medium">{venue.min_booking_hours}h</span></p>
              <p>Min notice: <span className="text-gray-900 font-medium">{venue.min_notice_hours}h</span></p>
            </div>
          </Section>

          <Section title="Availability">
            {availability.length > 0 ? (
              <div className="text-sm text-gray-600 space-y-1">
                {availability.map((a) => (
                  <div key={a.day_of_week} className="flex justify-between">
                    <span>{DAY_LABELS[a.day_of_week]}</span>
                    <span className="text-gray-900 font-medium">{a.open_time} – {a.close_time}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400">No availability set.</p>
            )}
          </Section>
        </div>

        <div className="space-y-6">
          <Section title="Venue status">
            <div className="mb-4"><VenueStatusBadge status={venue.status} /></div>
            <p className="text-xs text-gray-500 mb-4">
              Owner: <span className="text-gray-900 font-medium">{owner?.full_name ?? 'Unknown'}</span>
            </p>
            <div className="flex flex-col gap-2">
              <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={() => setDialog('approve')}>
                Approve
              </Button>
              <Button variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-50" onClick={() => setDialog('changes')}>
                Request Changes
              </Button>
              <Button variant="outline" className="border-red-300 text-red-700 hover:bg-red-50" onClick={() => setDialog('reject')}>
                Reject
              </Button>
            </div>
          </Section>

          <Section title="Conversation">
            <VenueConversation venueId={venue.id} currentUserId={currentUserId} initialMessages={initialMessages} />
          </Section>

          <Section title="Listing history">
            <ListingHistory events={events} />
          </Section>
        </div>
      </div>

      <Dialog open={dialog === 'approve'} onOpenChange={(open) => !open && setDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approve this venue?</DialogTitle>
            <DialogDescription>
              {venue.name} will immediately become visible on the marketplace, and the owner will be notified.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialog(null)}>Cancel</Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={() => void handleAction('approved')} disabled={submitting}>
              {submitting && <Loader2 className="h-4 w-4 animate-spin mr-1" />} Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={dialog === 'changes'} onOpenChange={(open) => !open && setDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request changes</DialogTitle>
            <DialogDescription>
              Explain what the owner needs to fix. They&apos;ll see this message and can resubmit once updated.
            </DialogDescription>
          </DialogHeader>
          <Textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="e.g. Please upload clearer photos and add pricing information."
            className="min-h-24"
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialog(null)}>Cancel</Button>
            <Button
              className="bg-orange-600 hover:bg-orange-700 text-white"
              onClick={() => void handleAction('changes_requested')}
              disabled={submitting || !reason.trim()}
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin mr-1" />} Send request
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={dialog === 'reject'} onOpenChange={(open) => !open && setDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject this venue?</DialogTitle>
            <DialogDescription>
              Provide a reason. The owner can edit the listing and resubmit it later.
            </DialogDescription>
          </DialogHeader>
          <Textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="e.g. This venue doesn't meet our listing requirements because..."
            className="min-h-24"
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialog(null)}>Cancel</Button>
            <Button
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={() => void handleAction('rejected')}
              disabled={submitting || !reason.trim()}
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin mr-1" />} Reject
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
