import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { createClient } from '@/lib/supabase/server'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/Login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, full_name')
    .eq('id', user.id)
    .single()

  if (profile?.role === 'owner') redirect('/host')
  if (profile?.role === 'admin') redirect('/admin')

  const firstName = profile?.full_name?.split(' ')[0] ?? null

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-gray-900">
              {firstName ? `Welcome back, ${firstName}` : 'Welcome back'}
            </h1>
            <p className="mt-1 text-gray-500">Find and book your next perfect venue.</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-3 mb-10">
            {[
              { label: 'Upcoming bookings', value: '0', note: 'No upcoming events' },
              { label: 'Saved venues', value: '0', note: 'Start exploring' },
              { label: 'Past bookings', value: '0', note: 'No history yet' },
            ].map(stat => (
              <div key={stat.label} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                <p className="mt-1 text-4xl font-bold text-[#452dfa]">{stat.value}</p>
                <p className="mt-1 text-xs text-gray-400">{stat.note}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-10 shadow-sm text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Find your perfect venue</h2>
            <p className="text-gray-500 mb-6 text-sm">
              Browse unique spaces across New Zealand — birthdays, weddings, workshops, and more.
            </p>
            <Link
              href="/venues"
              className="inline-block rounded-lg bg-[#452dfa] px-6 py-3 text-white font-semibold hover:bg-[#3b26d4] transition-colors"
            >
              Browse venues
            </Link>
          </div>
        </div>
      </main>
    </>
  )
}
