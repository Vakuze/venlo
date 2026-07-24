import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

interface SenderRef { role: string }
interface VenueRef { name: string; owner: { full_name: string | null } | { full_name: string | null }[] | null }
interface MessageRow {
  id: string
  venue_id: string
  message: string
  created_at: string
  sender: SenderRef | SenderRef[] | null
  venue: VenueRef | VenueRef[] | null
}

const one = <T,>(v: T | T[] | null): T | null => (Array.isArray(v) ? v[0] ?? null : v)

export default async function AdminMessagesPage() {
  const supabase = await createClient()

  const { data: raw } = await supabase
    .from('venue_messages')
    .select('id, venue_id, message, created_at, sender:profiles!sender_id(role), venue:venues(name, owner:profiles!owner_id(full_name))')
    .order('created_at', { ascending: false })

  const messages = (raw ?? []) as unknown as MessageRow[]

  const latestByVenue = new Map<string, MessageRow>()
  for (const m of messages) {
    if (!latestByVenue.has(m.venue_id)) latestByVenue.set(m.venue_id, m)
  }

  const threads = Array.from(latestByVenue.values())

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
        <p className="mt-1 text-sm text-gray-500">Conversations between admins and venue owners.</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        {threads.length === 0 ? (
          <p className="py-16 text-center text-sm text-gray-500">No conversations yet.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {threads.map((thread) => {
              const venue = one(thread.venue)
              const owner = venue ? one(venue.owner) : null
              const sender = one(thread.sender)
              const waitingLabel = sender?.role === 'owner' ? 'Admin reply required' : 'Waiting for owner response'
              return (
                <Link
                  key={thread.venue_id}
                  href={`/admin/venues/${thread.venue_id}`}
                  className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900">{venue?.name ?? 'Venue'}</p>
                    <p className="text-xs text-gray-500">{owner?.full_name ?? 'Unknown owner'}</p>
                    <p className="text-sm text-gray-600 truncate mt-1 max-w-md">{thread.message}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span
                      className={`inline-flex text-xs font-medium px-2.5 py-1 rounded-full ${
                        waitingLabel === 'Admin reply required' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {waitingLabel}
                    </span>
                    <p className="text-xs text-gray-400 mt-1.5">
                      {new Date(thread.created_at).toLocaleDateString('en-NZ', { day: 'numeric', month: 'short' })}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
