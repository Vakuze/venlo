import type { AmenitiesStepProps } from '../types'
import type { Amenity, EventType } from '@/lib/types'

function ToggleChip({
  label,
  selected,
  onToggle,
}: {
  label: string
  selected: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`px-3 py-2 rounded-lg border text-sm font-medium transition-all ${
        selected
          ? 'border-[#452dfa] bg-[#452dfa]/5 text-[#452dfa]'
          : 'border-gray-200 text-gray-700 hover:border-gray-300'
      }`}
    >
      {label}
    </button>
  )
}

function groupByCategory(amenities: Amenity[]) {
  return amenities.reduce<Record<string, Amenity[]>>((acc, a) => {
    const cat = a.category ?? 'Other'
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(a)
    return acc
  }, {})
}

const CATEGORY_LABELS: Record<string, string> = {
  facilities: 'Facilities',
  av: 'AV & Tech',
  catering: 'Food & Drink',
  parking: 'Parking',
  Other: 'Other',
}

export function AmenitiesStep({ form, onChange, amenities, eventTypes }: AmenitiesStepProps) {
  function toggleAmenity(id: string) {
    const current = form.amenity_ids
    const next = current.includes(id) ? current.filter(x => x !== id) : [...current, id]
    onChange({ amenity_ids: next })
  }

  function toggleEventType(id: string) {
    const current = form.event_type_ids
    const next = current.includes(id) ? current.filter(x => x !== id) : [...current, id]
    onChange({ event_type_ids: next })
  }

  const grouped = groupByCategory(amenities)

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-sm font-semibold text-gray-800 mb-1">Amenities</h3>
        <p className="text-xs text-gray-500 mb-4">Select everything your venue offers.</p>

        {Object.entries(grouped).map(([category, items]) => (
          <div key={category} className="mb-5">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              {CATEGORY_LABELS[category] ?? category}
            </p>
            <div className="flex flex-wrap gap-2">
              {items.map((a: Amenity) => (
                <ToggleChip
                  key={a.id}
                  label={a.name}
                  selected={form.amenity_ids.includes(a.id)}
                  onToggle={() => toggleAmenity(a.id)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-gray-100">
        <h3 className="text-sm font-semibold text-gray-800 mb-1">Suitable event types</h3>
        <p className="text-xs text-gray-500 mb-4">
          This helps customers find your space when filtering by event type.
        </p>
        <div className="flex flex-wrap gap-2">
          {eventTypes.map((et: EventType) => (
            <ToggleChip
              key={et.id}
              label={et.name}
              selected={form.event_type_ids.includes(et.id)}
              onToggle={() => toggleEventType(et.id)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
