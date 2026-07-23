import type { StepProps } from '../types'

function PriceInput({
  label,
  value,
  onChange,
  required = false,
  hint,
  prefix = 'NZD $',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  required?: boolean
  hint?: string
  prefix?: string
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}{' '}
        {required
          ? <span className="text-red-500">*</span>
          : <span className="text-gray-400 font-normal">(optional)</span>}
      </label>
      <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-[#452dfa] focus-within:border-transparent transition">
        <span className="px-3 py-3 bg-gray-50 border-r border-gray-300 text-sm text-gray-500 whitespace-nowrap">
          {prefix}
        </span>
        <input
          type="number"
          min="0"
          step="0.01"
          value={value}
          onChange={e => onChange(e.target.value)}
          className="flex-1 px-3 py-3 text-sm focus:outline-none bg-white"
          placeholder="0.00"
        />
      </div>
      {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
    </div>
  )
}

export function PricingStep({ form, onChange }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <PriceInput
          label="Hourly rate"
          value={form.hourly_rate}
          onChange={v => onChange({ hourly_rate: v })}
          required
          hint="Price per hour — required"
        />
        <PriceInput
          label="Daily rate"
          value={form.daily_rate}
          onChange={v => onChange({ daily_rate: v })}
          hint="Flat rate for a full day"
        />
      </div>

      <div className="pt-2 border-t border-gray-100">
        <p className="text-sm font-semibold text-gray-800 mb-4">Booking rules</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Min booking hours
            </label>
            <input
              type="number"
              min={1}
              value={form.min_booking_hours}
              onChange={e => onChange({ min_booking_hours: parseInt(e.target.value) || 1 })}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#452dfa] focus:border-transparent transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Max booking hours <span className="text-gray-400 font-normal">(opt)</span>
            </label>
            <input
              type="number"
              min={1}
              value={form.max_booking_hours}
              onChange={e => onChange({ max_booking_hours: e.target.value })}
              placeholder="No limit"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#452dfa] focus:border-transparent transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Min notice (hours)
            </label>
            <select
              value={form.min_notice_hours}
              onChange={e => onChange({ min_notice_hours: parseInt(e.target.value) })}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#452dfa] focus:border-transparent transition bg-white"
            >
              {[1, 2, 4, 8, 12, 24, 48, 72].map(h => (
                <option key={h} value={h}>{h < 24 ? `${h}h` : `${h / 24} day${h > 24 ? 's' : ''}`}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-gray-100">
        <p className="text-sm font-semibold text-gray-800 mb-4">Additional fees</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <PriceInput
            label="Cleaning fee"
            value={form.cleaning_fee}
            onChange={v => onChange({ cleaning_fee: v })}
            hint="One-time fee added to every booking"
          />
          <PriceInput
            label="Security deposit"
            value={form.deposit_amount}
            onChange={v => onChange({ deposit_amount: v })}
            hint="Refunded after a successful event"
          />
        </div>
      </div>

      <div className="rounded-xl bg-gray-50 border border-gray-200 p-4 space-y-2">
        <p className="text-xs font-semibold text-gray-600">How Venlo commission works</p>
        <p className="text-xs text-gray-500">
          Venlo charges a <span className="font-medium">10% platform commission</span> on the venue fee.
          This is deducted from your payout — customers see the full price. Cleaning fees and deposits
          are passed through to you in full.
        </p>
        {form.hourly_rate && (
          <div className="mt-3 pt-3 border-t border-gray-200 text-xs text-gray-700 space-y-1">
            <div className="flex justify-between">
              <span>Example: 3-hour booking</span>
              <span>NZD ${(parseFloat(form.hourly_rate) * 3).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Venlo commission (10%)</span>
              <span>− NZD ${(parseFloat(form.hourly_rate) * 3 * 0.1).toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-semibold text-green-700 pt-1 border-t border-gray-200">
              <span>Your payout</span>
              <span>NZD ${(parseFloat(form.hourly_rate) * 3 * 0.9).toFixed(2)}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
