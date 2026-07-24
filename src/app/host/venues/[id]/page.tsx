import { notFound, redirect } from 'next/navigation'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { createClient } from '@/lib/supabase/server'
import { VenueStatusBadge } from '@/components/venue-status-badge'
import { VenueDetailClient } from './venue-detail-client'

export default async function HostVenueDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/Login')

  const { data: venue } = await supabase.from('venues').select('*').eq('id', id).single()
  if (!venue) notFound()
  if (venue.owner_id !== user.id) redirect('/host')

  const { data: events } = await supabase
    .from('venue_moderation_events')
    .select('id, action, message, created_at, actor:profiles!actor_id(full_name)')
    .eq('venue_id', id)
    .order('created_at', { ascending: false })

  const latestFeedback = events?.find((e) => e.action === 'changes_requested' || e.action === 'rejected')

  const { data: messages } = await supabase
    .from('venue_messages')
    .select('id, venue_id, sender_id, message, read_at, created_at, sender:profiles!sender_id(full_name, role)')
    .eq('venue_id', id)
    .order('created_at', { ascending: true })

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link href="/host" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-6">
            <ChevronLeft className="h-4 w-4" /> Back to dashboard
          </Link>

          <div className="flex items-center gap-3 mb-8">
            <h1 className="text-2xl font-bold text-gray-900">{venue.name}</h1>
            <VenueStatusBadge status={venue.status} />
          </div>

          <VenueDetailClient
            venue={venue}
            latestFeedback={latestFeedback ?? null}
            initialMessages={messages ?? []}
            currentUserId={user.id}
          />
        </div>
      </main>
    </>
  )
}
