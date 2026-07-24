'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import type { Amenity, EventType } from '@/lib/types'
import { DEFAULT_FORM, STEPS, type VenueFormData } from './types'
import { DetailsStep } from './steps/details'
import { LocationStep } from './steps/location'
import { CapacityStep } from './steps/capacity'
import { AmenitiesStep } from './steps/amenities'
import { PricingStep } from './steps/pricing'
import { AvailabilityStep } from './steps/availability'
import { PhotosStep } from './steps/photos'
import { ReviewStep } from './steps/review'

type Props = {
  amenities: Amenity[]
  eventTypes: EventType[]
}

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-gray-500">
          Step {current} of {total}
        </span>
        <span className="text-xs font-medium text-gray-500">
          {STEPS[current - 1]?.label}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-1.5">
        <div
          className="bg-[#452dfa] h-1.5 rounded-full transition-all duration-300"
          style={{ width: `${(current / total) * 100}%` }}
        />
      </div>
      <div className="mt-3 hidden sm:flex gap-1">
        {STEPS.map(s => (
          <div
            key={s.id}
            className={`flex-1 text-center text-xs py-0.5 rounded transition-colors ${
              s.id === current
                ? 'bg-[#452dfa]/10 text-[#452dfa] font-medium'
                : s.id < current
                ? 'text-gray-400'
                : 'text-gray-300'
            }`}
          >
            {s.label}
          </div>
        ))}
      </div>
    </div>
  )
}

function validateStep(step: number, form: VenueFormData): string | null {
  switch (step) {
    case 1:
      if (!form.name.trim()) return 'Venue name is required.'
      if (!form.description.trim()) return 'Description is required.'
      if (!form.venue_type) return 'Please select a venue type.'
      return null
    case 2:
      if (!form.address.trim()) return 'Street address is required.'
      if (!form.city) return 'City is required.'
      return null
    case 3:
      if (form.max_guests < 1) return 'Maximum guests must be at least 1.'
      if (form.min_guests > form.max_guests) return 'Minimum guests cannot exceed maximum.'
      return null
    case 5:
      if (!form.hourly_rate || parseFloat(form.hourly_rate) <= 0)
        return 'An hourly rate is required.'
      return null
    case 6:
      if (!form.availability.some(d => d.is_available))
        return 'At least one day must be available.'
      return null
    case 7:
      if (form.photos.length === 0) return 'Please upload at least one photo.'
      return null
    default:
      return null
  }
}

export function VenueWizard({ amenities, eventTypes }: Props) {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState<VenueFormData>(DEFAULT_FORM)
  const [stepError, setStepError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const totalSteps = STEPS.length

  function updateForm(updates: Partial<VenueFormData>) {
    setForm(prev => ({ ...prev, ...updates }))
  }

  function handleNext() {
    const error = validateStep(step, form)
    if (error) { setStepError(error); return }
    setStepError(null)
    setStep(s => Math.min(s + 1, totalSteps))
  }

  function handleBack() {
    setStepError(null)
    setStep(s => Math.max(s - 1, 1))
  }

  async function handleSubmit() {
    setSubmitting(true)
    setSubmitError(null)

    const supabase = createClient()

    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Not authenticated')

      // 1. Create venue record
      const { data: venue, error: venueError } = await supabase
        .from('venues')
        .insert({
          owner_id: user.id,
          name: form.name.trim(),
          description: form.description.trim(),
          venue_type: form.venue_type || null,
          cancellation_policy: form.cancellation_policy,
          house_rules: form.house_rules.trim() || null,
          instant_booking: form.instant_booking,
          address: form.address.trim(),
          suburb: form.suburb.trim() || null,
          city: form.city,
          region: form.region || null,
          country: 'NZ',
          min_booking_hours: form.min_booking_hours,
          max_booking_hours: form.max_booking_hours ? parseInt(form.max_booking_hours) : null,
          min_notice_hours: form.min_notice_hours,
          status: 'pending_review',
        })
        .select()
        .single()

      if (venueError) throw venueError

      // 2. Upload photos to Supabase Storage
      for (let i = 0; i < form.photos.length; i++) {
        const photo = form.photos[i]
        const ext = photo.name.split('.').pop() ?? 'jpg'
        const path = `${venue.id}/${Date.now()}-${i}.${ext}`

        const { error: uploadError } = await supabase.storage
          .from('venue-photos')
          .upload(path, photo, { contentType: photo.type })

        if (uploadError) throw uploadError

        const { data: { publicUrl } } = supabase.storage
          .from('venue-photos')
          .getPublicUrl(path)

        await supabase.from('venue_photos').insert({
          venue_id: venue.id,
          url: publicUrl,
          storage_path: path,
          is_primary: i === 0,
          display_order: i,
        })
      }

      // 3. Capacity
      await supabase.from('venue_capacity').insert({
        venue_id: venue.id,
        min_guests: form.min_guests,
        max_guests: form.max_guests,
        standing_capacity: form.standing_capacity ? parseInt(form.standing_capacity) : null,
        seated_capacity: form.seated_capacity ? parseInt(form.seated_capacity) : null,
      })

      // 4. Pricing
      const pricingRows = []
      if (form.hourly_rate && parseFloat(form.hourly_rate) > 0) {
        pricingRows.push({ venue_id: venue.id, pricing_type: 'hourly', amount: parseFloat(form.hourly_rate), currency: 'NZD' })
      }
      if (form.daily_rate && parseFloat(form.daily_rate) > 0) {
        pricingRows.push({ venue_id: venue.id, pricing_type: 'daily', amount: parseFloat(form.daily_rate), currency: 'NZD', label: 'Full day', duration_hours: 8 })
      }
      if (pricingRows.length > 0) await supabase.from('venue_pricing').insert(pricingRows)

      // 5. Fees
      const feeRows = []
      if (form.cleaning_fee && parseFloat(form.cleaning_fee) > 0) {
        feeRows.push({ venue_id: venue.id, fee_type: 'cleaning', label: 'Cleaning fee', amount: parseFloat(form.cleaning_fee), is_refundable: false })
      }
      if (form.deposit_amount && parseFloat(form.deposit_amount) > 0) {
        feeRows.push({ venue_id: venue.id, fee_type: 'deposit', label: 'Security deposit', amount: parseFloat(form.deposit_amount), is_refundable: true })
      }
      if (feeRows.length > 0) await supabase.from('venue_fees').insert(feeRows)

      // 6. Availability
      const availRows = form.availability
        .filter(d => d.is_available)
        .map(d => ({ venue_id: venue.id, day_of_week: d.day_of_week, open_time: d.open_time, close_time: d.close_time, is_available: true }))
      if (availRows.length > 0) await supabase.from('venue_availability').insert(availRows)

      // 7. Amenities
      if (form.amenity_ids.length > 0) {
        await supabase.from('venue_amenities').insert(
          form.amenity_ids.map(amenity_id => ({ venue_id: venue.id, amenity_id }))
        )
      }

      // 8. Event types
      if (form.event_type_ids.length > 0) {
        await supabase.from('venue_event_types').insert(
          form.event_type_ids.map(event_type_id => ({ venue_id: venue.id, event_type_id }))
        )
      }

      router.push('/host?submitted=true')

    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setSubmitting(false)
    }
  }

  const stepProps = { form, onChange: updateForm }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">List your venue</h1>
        <p className="text-sm text-gray-500 mt-1">
          Fill in the details below and we&apos;ll review your listing within 1–2 business days.
        </p>
      </div>

      <StepIndicator current={step} total={totalSteps} />

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
        {step === 1 && <DetailsStep {...stepProps} />}
        {step === 2 && <LocationStep {...stepProps} />}
        {step === 3 && <CapacityStep {...stepProps} />}
        {step === 4 && <AmenitiesStep {...stepProps} amenities={amenities} eventTypes={eventTypes} />}
        {step === 5 && <PricingStep {...stepProps} />}
        {step === 6 && <AvailabilityStep {...stepProps} />}
        {step === 7 && <PhotosStep {...stepProps} />}
        {step === 8 && <ReviewStep form={form} />}

        {(stepError || submitError) && (
          <div className="mt-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            {stepError || submitError}
          </div>
        )}

        <div className="mt-8 flex items-center justify-between">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 1}
            className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back
          </button>

          {step < totalSteps ? (
            <button
              type="button"
              onClick={handleNext}
              className="flex items-center gap-1.5 rounded-xl bg-[#452dfa] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#3b26d4] transition-colors"
            >
              Continue
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void handleSubmit()}
              disabled={submitting}
              className="flex items-center gap-2 rounded-xl bg-[#452dfa] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#3b26d4] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {submitting ? 'Submitting…' : 'Submit for review'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
