import { NZ_CITIES, NZ_REGIONS } from '../types'
import type { StepProps } from '../types'

export function LocationStep({ form, onChange }: StepProps) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Street address <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={form.address}
          onChange={e => onChange({ address: e.target.value })}
          placeholder="e.g. 123 Karangahape Road"
          className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#452dfa] focus:border-transparent transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Suburb <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <input
          type="text"
          value={form.suburb}
          onChange={e => onChange({ suburb: e.target.value })}
          placeholder="e.g. Grey Lynn"
          className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#452dfa] focus:border-transparent transition"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            City <span className="text-red-500">*</span>
          </label>
          <select
            value={form.city}
            onChange={e => onChange({ city: e.target.value })}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#452dfa] focus:border-transparent transition bg-white"
          >
            {NZ_CITIES.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Region
          </label>
          <select
            value={form.region}
            onChange={e => onChange({ region: e.target.value })}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#452dfa] focus:border-transparent transition bg-white"
          >
            {NZ_REGIONS.map(region => (
              <option key={region} value={region}>{region}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="rounded-xl bg-blue-50 border border-blue-100 px-4 py-3">
        <p className="text-xs text-blue-700">
          <span className="font-semibold">Note:</span> Your exact address is only shown to confirmed customers.
          Listings display the suburb and city publicly.
        </p>
      </div>
    </div>
  )
}
