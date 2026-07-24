import type { StepProps } from '../types'

function NumberInput({
  label,
  value,
  onChange,
  min = 1,
  required = false,
  hint,
}: {
  label: string
  value: number | string
  onChange: (v: string) => void
  min?: number
  required?: boolean
  hint?: string
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
        {!required && <span className="text-gray-400 font-normal"> (optional)</span>}
      </label>
      <input
        type="number"
        value={value}
        min={min}
        onChange={e => onChange(e.target.value)}
        className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#452dfa] focus:border-transparent transition"
      />
      {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
    </div>
  )
}

export function CapacityStep({ form, onChange }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <NumberInput
          label="Minimum guests"
          value={form.min_guests}
          onChange={v => onChange({ min_guests: parseInt(v) || 1 })}
          min={1}
          required
          hint="Smallest group you'll accept"
        />
        <NumberInput
          label="Maximum guests"
          value={form.max_guests}
          onChange={v => onChange({ max_guests: parseInt(v) || 1 })}
          min={1}
          required
          hint="Maximum safe capacity"
        />
      </div>

      <div className="pt-2 border-t border-gray-100">
        <p className="text-sm font-medium text-gray-700 mb-4">
          Specific capacities <span className="text-gray-400 font-normal">(optional)</span>
        </p>
        <div className="grid grid-cols-2 gap-4">
          <NumberInput
            label="Standing"
            value={form.standing_capacity}
            onChange={v => onChange({ standing_capacity: v })}
            min={0}
            hint="Standing/cocktail layout"
          />
          <NumberInput
            label="Seated"
            value={form.seated_capacity}
            onChange={v => onChange({ seated_capacity: v })}
            min={0}
            hint="Seated/banquet layout"
          />
        </div>
      </div>

      <div className="rounded-xl bg-amber-50 border border-amber-100 px-4 py-3">
        <p className="text-xs text-amber-700">
          Maximum guest count is shown prominently on your listing. Make sure it reflects a safe and
          comfortable capacity for your space.
        </p>
      </div>
    </div>
  )
}
