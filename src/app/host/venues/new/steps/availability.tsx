import type { StepProps, AvailabilityDay } from '../types'

export function AvailabilityStep({ form, onChange }: StepProps) {
  function updateDay(index: number, updates: Partial<AvailabilityDay>) {
    const next = form.availability.map((d, i) => i === index ? { ...d, ...updates } : d)
    onChange({ availability: next })
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500">
        Set the days and hours your venue is available for bookings.
        Customers can only book within these windows.
      </p>

      <div className="space-y-3">
        {form.availability.map((day, i) => (
          <div
            key={day.day_of_week}
            className={`rounded-xl border p-4 transition-colors ${
              day.is_available ? 'border-gray-200 bg-white' : 'border-gray-100 bg-gray-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => updateDay(i, { is_available: !day.is_available })}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors flex-shrink-0 ${
                    day.is_available ? 'bg-[#452dfa]' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
                      day.is_available ? 'translate-x-4' : 'translate-x-0.5'
                    }`}
                  />
                </button>
                <span className={`text-sm font-medium w-24 ${day.is_available ? 'text-gray-900' : 'text-gray-400'}`}>
                  {day.label}
                </span>
              </div>

              {day.is_available ? (
                <div className="flex items-center gap-2">
                  <input
                    type="time"
                    value={day.open_time}
                    onChange={e => updateDay(i, { open_time: e.target.value })}
                    className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#452dfa] focus:border-transparent"
                  />
                  <span className="text-gray-400 text-sm">to</span>
                  <input
                    type="time"
                    value={day.close_time}
                    onChange={e => updateDay(i, { close_time: e.target.value })}
                    className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#452dfa] focus:border-transparent"
                  />
                </div>
              ) : (
                <span className="text-sm text-gray-400">Unavailable</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2 pt-2">
        <button
          type="button"
          onClick={() => onChange({ availability: form.availability.map(d => ({ ...d, is_available: true })) })}
          className="text-xs text-[#452dfa] hover:underline"
        >
          Select all
        </button>
        <span className="text-gray-300">·</span>
        <button
          type="button"
          onClick={() => onChange({ availability: form.availability.map(d => ({ ...d, is_available: false })) })}
          className="text-xs text-gray-500 hover:underline"
        >
          Clear all
        </button>
      </div>
    </div>
  )
}
