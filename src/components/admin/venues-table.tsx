import Link from 'next/link'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { VenueStatusBadge } from '@/components/venue-status-badge'
import type { VenueStatus } from '@/lib/types'

export interface AdminVenueRow {
  id: string
  name: string
  status: VenueStatus
  city: string
  suburb: string | null
  submitted_at: string | null
  updated_at: string
  owner_name: string | null
}

function formatDate(value: string | null) {
  if (!value) return '—'
  return new Date(value).toLocaleDateString('en-NZ', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function VenuesTable({ venues }: { venues: AdminVenueRow[] }) {
  if (venues.length === 0) {
    return (
      <div className="py-16 text-center text-sm text-gray-500">
        No venue listings match your filters.
      </div>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Venue Name</TableHead>
          <TableHead>Owner</TableHead>
          <TableHead>Location</TableHead>
          <TableHead>Submitted Date</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Last Updated</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {venues.map((venue) => (
          <TableRow key={venue.id}>
            <TableCell className="font-medium text-gray-900">{venue.name}</TableCell>
            <TableCell className="text-gray-600">{venue.owner_name ?? 'Unknown'}</TableCell>
            <TableCell className="text-gray-600">
              {[venue.suburb, venue.city].filter(Boolean).join(', ')}
            </TableCell>
            <TableCell className="text-gray-600">{formatDate(venue.submitted_at)}</TableCell>
            <TableCell><VenueStatusBadge status={venue.status} /></TableCell>
            <TableCell className="text-gray-600">{formatDate(venue.updated_at)}</TableCell>
            <TableCell className="text-right">
              <Link href={`/admin/venues/${venue.id}`} className="text-sm font-medium text-[#452dfa] hover:underline">
                Review
              </Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
