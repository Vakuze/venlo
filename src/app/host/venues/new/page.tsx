import { redirect } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { createClient } from '@/lib/supabase/server'
import { VenueWizard } from './venue-wizard'

export default async function NewVenuePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/Login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (!profile || (profile.role !== 'owner' && profile.role !== 'admin')) {
    redirect('/dashboard')
  }

  // Fetch reference data server-side for the amenities step
  const [{ data: amenities }, { data: eventTypes }] = await Promise.all([
    supabase.from('amenities').select('*').order('category').order('name'),
    supabase.from('event_types').select('*').order('name'),
  ])

  return (
    <>
      <Navbar />
      <VenueWizard
        amenities={amenities ?? []}
        eventTypes={eventTypes ?? []}
      />
    </>
  )
}
