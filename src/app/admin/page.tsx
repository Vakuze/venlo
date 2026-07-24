import Link from 'next/link'
import { Bell, Building2, CheckCircle2, Clock, XCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { VenueFilters } from '@/components/admin/venue-filters'
import { VenuesTable, type AdminVenueRow } from '@/components/admin/venues-table'
import type { VenueStatus } from '@/lib/types'

interface RawVenueRow {
  id: string
  name: string
  status: VenueStatus
  city: string
  suburb: string | null
  submitted_at: string | null
  updated_at: string
  owner: { full_name: string | null } | { full_name: string | null }[] | null
}

function ownerName(owner: RawVenueRow['owner']) {
  if (!owner) return null
  return Array.isArray(owner) ? owner[0]?.full_name ?? null : owner.full_name
}

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string; sort?: string }>
}) {
  const supabase = await createClient()
  const params = await searchParams

  const { data: allVenues } = await supabase.from('venues').select('id, status')
  const pendingCount = allVenues?.filter((v) => v.status === 'pending_review').length ?? 0
  const approvedCount = allVenues?.filter((v) => v.status === 'active').length ?? 0
  const rejectedCount = allVenues?.filter((v) => v.status === 'rejected').length ?? 0
  const totalCount = allVenues?.length ?? 0

  const { data: rawVenues } = await supabase
    .from('venues')
    .select('id, name, status, city, suburb, submitted_at, updated_at, owner:profiles!owner_id(full_name)')

  let venues: AdminVenueRow[] = ((rawVenues ?? []) as unknown as RawVenueRow[]).map((v) => ({
    id: v.id,
    name: v.name,
    status: v.status,
    city: v.city,
    suburb: v.suburb,
    submitted_at: v.submitted_at,
    updated_at: v.updated_at,
    owner_name: ownerName(v.owner),
  }))

  if (params.status) {
    venues = venues.filter((v) => v.status === params.status)
  }
  if (params.q) {
    const q = params.q.toLowerCase()
    venues = venues.filter(
      (v) => v.name.toLowerCase().includes(q) || v.owner_name?.toLowerCase().includes(q),
    )
  }

  const sort = params.sort ?? 'newest'
  venues.sort((a, b) => {
    if (sort === 'oldest') return new Date(a.submitted_at ?? 0).getTime() - new Date(b.submitted_at ?? 0).getTime()
    if (sort === 'recently_updated') return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    return new Date(b.submitted_at ?? 0).getTime() - new Date(a.submitted_at ?? 0).getTime()
  })

  // Recent activity feed
  const { data: recentSubmissions } = await supabase
    .from('venues')
    .select('id, name, submitted_at')
    .eq('status', 'pending_review')
    .order('submitted_at', { ascending: false })
    .limit(5)

  const { data: recentResubmissions } = await supabase
    .from('venue_moderation_events')
    .select('id, venue_id, created_at, venue:venues(name)')
    .eq('action', 'resubmitted')
    .order('created_at', { ascending: false })
    .limit(5)

  const { data: unreadRaw } = await supabase
    .from('venue_messages')
    .select('id, venue_id, created_at, sender:profiles!sender_id(role), venue:venues(name)')
    .is('read_at', null)
    .order('created_at', { ascending: false })
    .limit(10)

  interface RecentResub { id: string; venue_id: string; created_at: string; venue: { name: string } | { name: string }[] | null }
  interface UnreadRow { id: string; venue_id: string; created_at: string; sender: { role: string } | { role: string }[] | null; venue: { name: string } | { name: string }[] | null }

  const venueNameOf = (v: { name: string } | { name: string }[] | null) => (Array.isArray(v) ? v[0]?.name : v?.name) ?? 'Venue'
  const roleOf = (s: { role: string } | { role: string }[] | null) => (Array.isArray(s) ? s[0]?.role : s?.role)

  const unreadFromOwners = ((unreadRaw ?? []) as unknown as UnreadRow[]).filter((m) => roleOf(m.sender) !== 'admin')

  const activityItems = [
    ...(recentSubmissions ?? []).map((v) => ({
      key: `sub-${v.id}`,
      icon: Building2,
      text: `New venue submitted: ${v.name}`,
      timestamp: v.submitted_at,
      href: `/admin/venues/${v.id}`,
    })),
    ...((recentResubmissions ?? []) as unknown as RecentResub[]).map((e) => ({
      key: `resub-${e.id}`,
      icon: Clock,
      text: `${venueNameOf(e.venue)} was resubmitted after requested changes`,
      timestamp: e.created_at,
      href: `/admin/venues/${e.venue_id}`,
    })),
    ...unreadFromOwners.map((m) => ({
      key: `msg-${m.id}`,
      icon: Bell,
      text: `New unread message from ${venueNameOf(m.venue)}'s owner`,
      timestamp: m.created_at,
      href: `/admin/venues/${m.venue_id}`,
    })),
  ]
    .sort((a, b) => new Date(b.timestamp ?? 0).getTime() - new Date(a.timestamp ?? 0).getTime())
    .slice(0, 8)

  const stats = [
    { label: 'Pending Venue Approvals', value: pendingCount, icon: Clock, accent: 'text-yellow-600 bg-yellow-50' },
    { label: 'Approved Venues', value: approvedCount, icon: CheckCircle2, accent: 'text-green-600 bg-green-50' },
    { label: 'Rejected Venues', value: rejectedCount, icon: XCircle, accent: 'text-red-600 bg-red-50' },
    { label: 'Total Venue Listings', value: totalCount, icon: Building2, accent: 'text-[#452dfa] bg-[#452dfa]/10' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Admin dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">Review venue submissions and manage owner communication.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">{stat.label}</p>
              <div className={`rounded-full p-2 ${stat.accent}`}>
                <stat.icon className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-2 text-3xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {activityItems.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm mb-8">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">Notifications</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {activityItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition-colors"
              >
                <item.icon className="h-4 w-4 text-gray-400 shrink-0" />
                <span className="text-sm text-gray-700 flex-1">{item.text}</span>
                <span className="text-xs text-gray-400 whitespace-nowrap">
                  {item.timestamp ? new Date(item.timestamp).toLocaleDateString('en-NZ', { day: 'numeric', month: 'short' }) : ''}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900 mb-3">Venue listings ({venues.length})</h2>
          <VenueFilters />
        </div>
        <VenuesTable venues={venues} />
      </div>
    </div>
  )
}
