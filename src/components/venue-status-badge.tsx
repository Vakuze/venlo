import { cn } from '@/lib/utils'
import type { VenueStatus } from '@/lib/types'

const STATUS_CONFIG: Record<VenueStatus, { label: string; className: string }> = {
  pending_review: { label: 'Pending Review', className: 'bg-yellow-100 text-yellow-700' },
  active: { label: 'Approved', className: 'bg-green-100 text-green-700' },
  changes_requested: { label: 'Changes Requested', className: 'bg-orange-100 text-orange-700' },
  rejected: { label: 'Rejected', className: 'bg-red-100 text-red-700' },
  draft: { label: 'Draft', className: 'bg-gray-100 text-gray-600' },
  inactive: { label: 'Inactive', className: 'bg-gray-100 text-gray-600' },
}

export function VenueStatusBadge({ status, className }: { status: VenueStatus; className?: string }) {
  const config = STATUS_CONFIG[status]
  return (
    <span
      className={cn(
        'inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap',
        config.className,
        className,
      )}
    >
      {config.label}
    </span>
  )
}
