import { redirect } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { createClient } from '@/lib/supabase/server'

export default async function HostDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ submitted?: string }>
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/Login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, full_name')
    .eq('id', user.id)
    .single()

  if (!profile || (profile.role !== 'owner' && profile.role !== 'admin')) {
    redirect('/dashboard')
  }

  // Fetch real venue stats
  const { data: venues } = await supabase
    .from('venues')
    .select('id, status')
    .eq('owner_id', user.id)

  const activeCount = venues?.filter(v => v.status === 'active').length ?? 0
  const pendingCount = venues?.filter(v => v.status === 'pending_review').length ?? 0
  const totalListings = venues?.length ?? 0

  const params = await searchParams
  const justSubmitted = params.submitted === 'true'
  const firstName = profile.full_name?.split(' ')[0] ?? null

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

          {justSubmitted && (
            <div className="mb-8 rounded-2xl bg-green-50 border border-green-200 p-5 flex gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-green-800">Listing submitted for review</p>
                <p className="text-sm text-green-700 mt-0.5">
                  Your venue has been submitted. The Venlo team will review it within 1–2 business days
                  and you&apos;ll be notified once it goes live.
                </p>
              </div>
            </div>
          )}

          <div className="mb-10 flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {firstName ? `${firstName}'s dashboard` : 'Host dashboard'}
              </h1>
              <p className="mt-1 text-gray-500">Manage your venues and bookings.</p>
            </div>
            <Link
              href="/host/venues/new"
              className="rounded-lg bg-[#452dfa] px-5 py-2.5 text-sm text-white font-semibold hover:bg-[#3b26d4] transition-colors"
            >
              + List a venue
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-10">
            {[
              { label: 'Active listings', value: activeCount.toString() },
              { label: 'Pending review', value: pendingCount.toString() },
              { label: 'Total bookings', value: '0' },
              { label: 'This month', value: 'NZD $0' },
            ].map(stat => (
              <div key={stat.label} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                <p className="mt-1 text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
            ))}
          </div>

          {totalListings === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-10 shadow-sm text-center">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">List your first venue</h2>
              <p className="text-gray-500 mb-6 text-sm">
                Create a listing to start receiving bookings. Venlo only charges a 10% commission
                on completed bookings — listing is free.
              </p>
              <Link
                href="/host/venues/new"
                className="inline-block rounded-lg bg-[#452dfa] px-6 py-3 text-white font-semibold hover:bg-[#3b26d4] transition-colors"
              >
                Create listing
              </Link>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h2 className="font-semibold text-gray-900">Your listings ({totalListings})</h2>
                <Link href="/host/venues/new" className="text-sm text-[#452dfa] font-medium hover:underline">
                  + Add new
                </Link>
              </div>
              <div className="divide-y divide-gray-100">
                {venues?.map(v => (
                  <div key={v.id} className="px-6 py-4 flex items-center justify-between">
                    <span className="text-sm text-gray-700 font-medium">{v.id}</span>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                      v.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : v.status === 'pending_review'
                        ? 'bg-yellow-100 text-yellow-700'
                        : v.status === 'draft'
                        ? 'bg-gray-100 text-gray-600'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {v.status.replace('_', ' ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
