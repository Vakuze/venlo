import type { StepProps } from '../types'

export function DetailsStep({ form, onChange }: StepProps) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Venue name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={form.name}
          onChange={e => onChange({ name: e.target.value })}
          placeholder="e.g. The Loft on Karangahape"
          maxLength={100}
          className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#452dfa] focus:border-transparent transition"
        />
        <p className="mt-1 text-xs text-gray-400">{form.name.length}/100</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          value={form.description}
          onChange={e => onChange({ description: e.target.value })}
          placeholder="Describe your space — the vibe, what makes it special, and what events it suits best."
          rows={5}
          maxLength={2000}
          className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#452dfa] focus:border-transparent transition resize-none"
        />
        <p className="mt-1 text-xs text-gray-400">{form.description.length}/2000</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Venue type <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: 'indoor', label: 'Indoor', emoji: '🏢' },
            { value: 'outdoor', label: 'Outdoor', emoji: '🌿' },
            { value: 'both', label: 'Indoor & Outdoor', emoji: '🏡' },
          ].map(opt => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange({ venue_type: opt.value as 'indoor' | 'outdoor' | 'both' })}
              className={`flex flex-col items-center gap-1.5 p-4 rounded-xl border-2 transition-all text-sm font-medium ${
                form.venue_type === opt.value
                  ? 'border-[#452dfa] bg-[#452dfa]/5 text-[#452dfa]'
                  : 'border-gray-200 text-gray-700 hover:border-gray-300'
              }`}
            >
              <span className="text-2xl">{opt.emoji}</span>
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Cancellation policy
        </label>
        <div className="space-y-2">
          {[
            { value: 'flexible', label: 'Flexible', desc: 'Full refund up to 24 hours before the event.' },
            { value: 'moderate', label: 'Moderate', desc: 'Full refund up to 5 days before. 50% refund within 5 days.' },
            { value: 'strict', label: 'Strict', desc: 'No refunds within 14 days of the event.' },
          ].map(opt => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange({ cancellation_policy: opt.value as 'flexible' | 'moderate' | 'strict' })}
              className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border-2 transition-all ${
                form.cancellation_policy === opt.value
                  ? 'border-[#452dfa] bg-[#452dfa]/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className={`mt-0.5 h-4 w-4 rounded-full border-2 flex-shrink-0 ${
                form.cancellation_policy === opt.value
                  ? 'border-[#452dfa] bg-[#452dfa]'
                  : 'border-gray-400'
              }`} />
              <div>
                <p className={`text-sm font-medium ${form.cancellation_policy === opt.value ? 'text-[#452dfa]' : 'text-gray-800'}`}>
                  {opt.label}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{opt.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          House rules <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <textarea
          value={form.house_rules}
          onChange={e => onChange({ house_rules: e.target.value })}
          placeholder="e.g. No smoking, music must end by 10pm, no confetti..."
          rows={3}
          className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#452dfa] focus:border-transparent transition resize-none"
        />
      </div>

      <div className="flex items-center justify-between p-4 rounded-xl border border-gray-200">
        <div>
          <p className="text-sm font-medium text-gray-800">Instant booking</p>
          <p className="text-xs text-gray-500 mt-0.5">Customers can book without waiting for your approval.</p>
        </div>
        <button
          type="button"
          onClick={() => onChange({ instant_booking: !form.instant_booking })}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            form.instant_booking ? 'bg-[#452dfa]' : 'bg-gray-300'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${
              form.instant_booking ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
    </div>
  )
}
