'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { AlertTriangle, Loader2, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { VenueConversation, type VenueMessageRow } from '@/components/venue-conversation'
import { createClient } from '@/lib/supabase/client'
import type { Venue } from '@/lib/types'

interface FeedbackEvent {
  action: 'changes_requested' | 'rejected' | 'submitted' | 'approved' | 'resubmitted'
  message: string | null
}

export function VenueDetailClient({
  venue,
  latestFeedback,
  initialMessages,
  currentUserId,
}: {
  venue: Venue
  latestFeedback: FeedbackEvent | null
  initialMessages: VenueMessageRow[]
  currentUserId: string
}) {
  const router = useRouter()
  const [resubmitting, setResubmitting] = useState(false)

  const canResubmit = venue.status === 'changes_requested' || venue.status === 'rejected'

  async function handleResubmit() {
    setResubmitting(true)
    const supabase = createClient()

    const { error } = await supabase
      .from('venues')
      .update({ status: 'pending_review' })
      .eq('id', venue.id)

    if (!error) {
      await supabase.from('venue_moderation_events').insert({
        venue_id: venue.id,
        actor_id: currentUserId,
        action: 'resubmitted',
      })
    }

    setResubmitting(false)
    router.refresh()
  }

  return (
    <div className="space-y-6">
      {canResubmit && (
        <div
          className={`rounded-2xl border p-5 flex gap-3 ${
            venue.status === 'rejected' ? 'bg-red-50 border-red-200' : 'bg-orange-50 border-orange-200'
          }`}
        >
          <AlertTriangle className={`h-5 w-5 shrink-0 mt-0.5 ${venue.status === 'rejected' ? 'text-red-600' : 'text-orange-600'}`} />
          <div className="flex-1">
            <p className={`text-sm font-semibold ${venue.status === 'rejected' ? 'text-red-800' : 'text-orange-800'}`}>
              {venue.status === 'rejected' ? 'Your listing was rejected' : 'Changes requested'}
            </p>
            <p className={`text-sm mt-0.5 ${venue.status === 'rejected' ? 'text-red-700' : 'text-orange-700'}`}>
              {(venue.status === 'rejected' ? venue.rejection_reason : latestFeedback?.message) ||
                'See the conversation below for details.'}
            </p>
            <Button
              size="sm"
              className="mt-3 bg-[#452dfa] hover:bg-[#3b26d4] text-white"
              onClick={() => void handleResubmit()}
              disabled={resubmitting}
            >
              {resubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-1.5" /> : <RotateCcw className="h-4 w-4 mr-1.5" />}
              Resubmit for review
            </Button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <h2 className="text-sm font-semibold text-gray-900 mb-4">Conversation with Venlo</h2>
        <VenueConversation venueId={venue.id} currentUserId={currentUserId} initialMessages={initialMessages} />
      </div>
    </div>
  )
}
