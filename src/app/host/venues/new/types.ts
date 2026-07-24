import type { Amenity, EventType } from '@/lib/types'

export type AvailabilityDay = {
  day_of_week: number
  label: string
  open_time: string
  close_time: string
  is_available: boolean
}

export type VenueFormData = {
  // Step 1 — Details
  name: string
  description: string
  venue_type: 'indoor' | 'outdoor' | 'both' | ''
  instant_booking: boolean
  cancellation_policy: 'flexible' | 'moderate' | 'strict'
  house_rules: string

  // Step 2 — Location
  address: string
  suburb: string
  city: string
  region: string

  // Step 3 — Capacity
  min_guests: number
  max_guests: number
  standing_capacity: string
  seated_capacity: string

  // Step 4 — Amenities & Event types
  amenity_ids: string[]
  event_type_ids: string[]

  // Step 5 — Pricing
  hourly_rate: string
  daily_rate: string
  min_booking_hours: number
  max_booking_hours: string
  min_notice_hours: number
  cleaning_fee: string
  deposit_amount: string

  // Step 6 — Availability
  availability: AvailabilityDay[]

  // Step 7 — Photos
  photos: File[]
  photoPreviewUrls: string[]
}

export const DEFAULT_FORM: VenueFormData = {
  name: '',
  description: '',
  venue_type: '',
  instant_booking: true,
  cancellation_policy: 'moderate',
  house_rules: '',
  address: '',
  suburb: '',
  city: 'Auckland',
  region: 'Auckland',
  min_guests: 1,
  max_guests: 50,
  standing_capacity: '',
  seated_capacity: '',
  amenity_ids: [],
  event_type_ids: [],
  hourly_rate: '',
  daily_rate: '',
  min_booking_hours: 2,
  max_booking_hours: '',
  min_notice_hours: 24,
  cleaning_fee: '',
  deposit_amount: '',
  availability: [
    { day_of_week: 0, label: 'Sunday',    open_time: '08:00', close_time: '22:00', is_available: true },
    { day_of_week: 1, label: 'Monday',    open_time: '08:00', close_time: '22:00', is_available: true },
    { day_of_week: 2, label: 'Tuesday',   open_time: '08:00', close_time: '22:00', is_available: true },
    { day_of_week: 3, label: 'Wednesday', open_time: '08:00', close_time: '22:00', is_available: true },
    { day_of_week: 4, label: 'Thursday',  open_time: '08:00', close_time: '22:00', is_available: true },
    { day_of_week: 5, label: 'Friday',    open_time: '08:00', close_time: '22:00', is_available: true },
    { day_of_week: 6, label: 'Saturday',  open_time: '08:00', close_time: '22:00', is_available: true },
  ],
  photos: [],
  photoPreviewUrls: [],
}

export type StepProps = {
  form: VenueFormData
  onChange: (updates: Partial<VenueFormData>) => void
}

export type AmenitiesStepProps = StepProps & {
  amenities: Amenity[]
  eventTypes: EventType[]
}

export const NZ_CITIES = [
  'Auckland', 'Wellington', 'Christchurch', 'Hamilton', 'Tauranga',
  'Dunedin', 'Palmerston North', 'Nelson', 'Rotorua', 'New Plymouth',
  'Napier', 'Hastings', 'Invercargill', 'Whanganui', 'Gisborne',
  'Blenheim', 'Porirua', 'Upper Hutt', 'Lower Hutt', 'Whangarei',
  'Queenstown', 'Cambridge', 'Levin', 'Timaru', 'Other',
]

export const NZ_REGIONS = [
  'Auckland', 'Bay of Plenty', 'Canterbury', 'Gisborne', "Hawke's Bay",
  'Manawatū-Whanganui', 'Marlborough', 'Nelson', 'Northland', 'Otago',
  'Southland', 'Taranaki', 'Tasman', 'Waikato', 'Wellington', 'West Coast',
]

export const STEPS = [
  { id: 1, label: 'Details' },
  { id: 2, label: 'Location' },
  { id: 3, label: 'Capacity' },
  { id: 4, label: 'Amenities' },
  { id: 5, label: 'Pricing' },
  { id: 6, label: 'Availability' },
  { id: 7, label: 'Photos' },
  { id: 8, label: 'Review' },
]
