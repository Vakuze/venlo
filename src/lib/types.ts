// ─── Enums ───────────────────────────────────────────────────────────────────

export type UserRole = 'customer' | 'owner' | 'admin'
export type VenueStatus = 'draft' | 'pending_review' | 'active' | 'inactive' | 'rejected' | 'changes_requested'
export type VenueModerationAction = 'submitted' | 'approved' | 'changes_requested' | 'rejected' | 'resubmitted'
export type VenueType = 'indoor' | 'outdoor' | 'both'
export type CancellationPolicy = 'flexible' | 'moderate' | 'strict'
export type PricingType = 'hourly' | 'daily' | 'half_day' | 'custom'
export type FeeType = 'cleaning' | 'deposit' | 'security' | 'setup' | 'custom'
export type BookingStatus = 'confirmed' | 'cancelled' | 'completed' | 'disputed'
export type PaymentStatus = 'pending' | 'paid' | 'refunded' | 'failed'
export type PayoutStatus = 'pending' | 'processing' | 'paid' | 'failed'
export type NotificationType =
  | 'booking_confirmed'
  | 'booking_cancelled'
  | 'payment_confirmed'
  | 'new_message'
  | 'review_received'
  | 'listing_approved'
  | 'listing_rejected'
  | 'changes_requested'

// ─── Core entities ────────────────────────────────────────────────────────────

export interface Profile {
  id: string
  role: UserRole
  full_name: string | null
  avatar_url: string | null
  phone: string | null
  bio: string | null
  created_at: string
  updated_at: string
}

export interface Venue {
  id: string
  owner_id: string
  name: string
  description: string | null
  address: string
  suburb: string | null
  city: string
  region: string | null
  country: string
  lat: number | null
  lng: number | null
  venue_type: VenueType | null
  status: VenueStatus
  instant_booking: boolean
  house_rules: string | null
  cancellation_policy: CancellationPolicy
  min_booking_hours: number
  max_booking_hours: number | null
  min_notice_hours: number
  max_advance_days: number
  approved_at: string | null
  approved_by: string | null
  rejection_reason: string | null
  submitted_at: string | null
  last_reviewed_at: string | null
  created_at: string
  updated_at: string
}

export interface VenuePricing {
  id: string
  venue_id: string
  pricing_type: PricingType
  amount: number
  currency: string
  label: string | null
  duration_hours: number | null
  is_active: boolean
  created_at: string
}

export interface VenueFee {
  id: string
  venue_id: string
  fee_type: FeeType
  label: string | null
  amount: number
  is_percentage: boolean
  is_refundable: boolean
  is_active: boolean
}

export interface Amenity {
  id: string
  name: string
  icon: string | null
  category: string | null
}

export interface EventType {
  id: string
  name: string
  icon: string | null
  slug: string
}

export interface VenuePhoto {
  id: string
  venue_id: string
  url: string
  storage_path: string | null
  is_primary: boolean
  display_order: number
  created_at: string
}

export interface VenueCapacity {
  id: string
  venue_id: string
  min_guests: number
  max_guests: number
  standing_capacity: number | null
  seated_capacity: number | null
}

export interface VenueAvailability {
  id: string
  venue_id: string
  day_of_week: number // 0 = Sunday
  open_time: string   // HH:MM
  close_time: string  // HH:MM
  is_available: boolean
}

export interface VenueBlockedDate {
  id: string
  venue_id: string
  blocked_date: string // YYYY-MM-DD
  reason: string | null
}

// ─── Bookings ─────────────────────────────────────────────────────────────────

export interface Booking {
  id: string
  venue_id: string
  customer_id: string
  status: BookingStatus
  start_datetime: string
  end_datetime: string
  duration_hours: number
  guest_count: number
  event_type: string | null
  special_requests: string | null
  currency: string
  subtotal: number             // base venue fee
  cleaning_fee: number
  deposit_amount: number
  platform_commission_rate: number // e.g. 0.10
  platform_commission: number      // deducted from owner
  owner_payout: number             // subtotal - commission
  total_charged: number            // what the customer pays
  payment_intent_id: string | null
  payment_status: PaymentStatus
  paid_at: string | null
  cancellation_reason: string | null
  cancelled_at: string | null
  cancelled_by: string | null
  refund_amount: number | null
  created_at: string
  updated_at: string
}

export interface BookingFee {
  id: string
  booking_id: string
  fee_type: string
  label: string
  amount: number
  is_refundable: boolean
}

// ─── Reviews ──────────────────────────────────────────────────────────────────

export interface Review {
  id: string
  booking_id: string
  venue_id: string
  customer_id: string
  rating: number
  comment: string | null
  owner_reply: string | null
  owner_replied_at: string | null
  created_at: string
}

// ─── Messaging ────────────────────────────────────────────────────────────────

export interface Conversation {
  id: string
  venue_id: string | null
  customer_id: string
  owner_id: string
  booking_id: string | null
  last_message_at: string | null
  created_at: string
}

export interface Message {
  id: string
  conversation_id: string
  sender_id: string
  content: string
  read_at: string | null
  created_at: string
}

// Admin <-> venue owner moderation thread (distinct from the customer-facing
// Conversation/Message above — one thread per venue, no booking involved).
export interface VenueMessage {
  id: string
  venue_id: string
  sender_id: string
  message: string
  read_at: string | null
  created_at: string
}

export interface VenueModerationEvent {
  id: string
  venue_id: string
  actor_id: string | null
  action: VenueModerationAction
  message: string | null
  created_at: string
}

// ─── Notifications & Payouts ──────────────────────────────────────────────────

export interface Notification {
  id: string
  user_id: string
  type: NotificationType
  title: string
  body: string
  data: Record<string, unknown> | null
  read_at: string | null
  created_at: string
}

export interface Payout {
  id: string
  owner_id: string
  booking_id: string
  amount: number
  currency: string
  status: PayoutStatus
  stripe_transfer_id: string | null
  paid_at: string | null
  created_at: string
}

// ─── Joined types (used in queries) ──────────────────────────────────────────

export interface VenueWithDetails extends Venue {
  photos: VenuePhoto[]
  capacity: VenueCapacity | null
  pricing: VenuePricing[]
  fees: VenueFee[]
  amenities: Amenity[]
  event_types: EventType[]
  owner: Pick<Profile, 'id' | 'full_name' | 'avatar_url'>
  avg_rating?: number
  review_count?: number
}

export interface BookingWithVenue extends Booking {
  venue: Pick<Venue, 'id' | 'name' | 'address' | 'city'>
  venue_photo?: Pick<VenuePhoto, 'url'>
}
