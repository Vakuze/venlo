import { FileUp, CheckCircle2, MessageSquareWarning, XCircle, RotateCcw } from 'lucide-react'

interface ActorRef { full_name: string | null }

export interface ModerationEventRow {
  id: string
  action: 'submitted' | 'approved' | 'changes_requested' | 'rejected' | 'resubmitted'
  message: string | null
  created_at: string
  actor: ActorRef | ActorRef[] | null
}

const ACTION_CONFIG: Record<ModerationEventRow['action'], { label: string; icon: typeof FileUp; className: string }> = {
  submitted: { label: 'Submitted', icon: FileUp, className: 'text-gray-500 bg-gray-100' },
  approved: { label: 'Approved', icon: CheckCircle2, className: 'text-green-600 bg-green-100' },
  changes_requested: { label: 'Requested Changes', icon: MessageSquareWarning, className: 'text-orange-600 bg-orange-100' },
  rejected: { label: 'Rejected', icon: XCircle, className: 'text-red-600 bg-red-100' },
  resubmitted: { label: 'Resubmitted', icon: RotateCcw, className: 'text-[#452dfa] bg-[#452dfa]/10' },
}

function actorName(actor: ActorRef | ActorRef[] | null) {
  const a = Array.isArray(actor) ? actor[0] : actor
  return a?.full_name ?? null
}

export function ListingHistory({ events }: { events: ModerationEventRow[] }) {
  if (events.length === 0) {
    return <p className="text-sm text-gray-400">No history yet.</p>
  }

  return (
    <ol className="space-y-4">
      {events.map((event, i) => {
        const config = ACTION_CONFIG[event.action]
        const name = actorName(event.actor)
        return (
          <li key={event.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span className={`flex h-7 w-7 items-center justify-center rounded-full shrink-0 ${config.className}`}>
                <config.icon className="h-3.5 w-3.5" />
              </span>
              {i < events.length - 1 && <span className="w-px flex-1 bg-gray-200 mt-1" />}
            </div>
            <div className="pb-4">
              <p className="text-sm font-medium text-gray-900">{config.label}</p>
              {name && <p className="text-xs text-gray-500 mt-0.5">by {name}</p>}
              {event.message && (
                <p className="text-xs text-gray-600 mt-1 bg-gray-50 rounded-lg px-2.5 py-1.5">{event.message}</p>
              )}
              <p className="text-xs text-gray-400 mt-1">
                {new Date(event.created_at).toLocaleString('en-NZ', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
