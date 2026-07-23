import { CheckCircle } from 'lucide-react'
import type { StepProps } from '../types'

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between items-start py-2.5 border-b border-gray-100 last:border-0">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-sm font-medium text-gray-900 text-right max-w-[60%]">{value || '—'}</span>
    </div>
  )
}

export function ReviewStep({ form }: Pick<StepProps, 'form'>) {
  const hourlyRate = form.hourly_rate ? `NZD $${parseFloat(form.hourly_rate).toFixed(2)}/hr` : null
  const dailyRate = form.daily_rate ? `NZD $${parseFloat(form.daily_rate).toFixed(2)}/day` : null
  const availableDays = form.availability.filter(d => d.is_available).map(d => d.label).join(', ')

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-green-50 border border-green-100 p-4 flex gap-3">
        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-green-800">Almost there!</p>
          <p className="text-xs text-green-700 mt-0.5">
            Your listing will be reviewed by the Venlo team before going live. This usually takes 1–2 business days.
          </p>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Details</p>
        <div className="bg-gray-50 rounded-xl px-4">
          <Row label="Name" value={form.name} />
          <Row label="Type" value={form.venue_type} />
          <Row label="Cancellation" value={form.cancellation_policy} />
          <Row label="Instant booking" value={form.instant_booking ? 'Yes' : 'No'} />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Location</p>
        <div className="bg-gray-50 rounded-xl px-4">
          <Row label="Address" value={form.address} />
          <Row label="Suburb" value={form.suburb} />
          <Row label="City" value={form.city} />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Capacity & pricing</p>
        <div className="bg-gray-50 rounded-xl px-4">
          <Row label="Guests" value={`${form.min_guests} – ${form.max_guests}`} />
          <Row label="Hourly rate" value={hourlyRate} />
          <Row label="Daily rate" value={dailyRate} />
          <Row label="Min booking" value={`${form.min_booking_hours}h`} />
          <Row label="Cleaning fee" value={form.cleaning_fee ? `NZD $${parseFloat(form.cleaning_fee).toFixed(2)}` : null} />
          <Row label="Deposit" value={form.deposit_amount ? `NZD $${parseFloat(form.deposit_amount).toFixed(2)}` : null} />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Availability</p>
        <div className="bg-gray-50 rounded-xl px-4">
          <Row label="Available days" value={availableDays || 'None set'} />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Content</p>
        <div className="bg-gray-50 rounded-xl px-4">
          <Row label="Photos" value={`${form.photos.length} uploaded`} />
          <Row label="Amenities" value={`${form.amenity_ids.length} selected`} />
          <Row label="Event types" value={`${form.event_type_ids.length} selected`} />
        </div>
      </div>
    </div>
  )
}
