'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Building2, Search } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import type { UserRole } from '@/lib/types'

export default function OnboardingPage() {
  const router = useRouter()

  const [fullName, setFullName] = useState('')
  const [role, setRole] = useState<UserRole>('customer')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [initialising, setInitialising] = useState(true)

  const supabase = createClient()

  useEffect(() => {
    async function init() {
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        router.push('/Login')
        return
      }

      // Pre-fill name from OAuth metadata
      const oauthName =
        (user.user_metadata?.full_name as string) ||
        (user.user_metadata?.name as string) ||
        ''
      setFullName(oauthName)

      // If profile already has a role, skip onboarding
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

      if (profile?.role) {
        router.push(profile.role === 'owner' ? '/host' : '/dashboard')
        return
      }

      // Carry over any role preference from the signup page
      const pendingRole = localStorage.getItem('pending_role')
      if (pendingRole === 'owner' || pendingRole === 'customer') {
        setRole(pendingRole)
      }

      setInitialising(false)
    }

    void init()
  }, [])

  async function handleComplete() {
    setLoading(true)
    setError(null)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/Login'); return }

    const { error } = await supabase
      .from('profiles')
      .upsert({ id: user.id, role, full_name: fullName || null })

    if (error) {
      setError('Something went wrong. Please try again.')
      setLoading(false)
      return
    }

    localStorage.removeItem('pending_role')
    router.push(role === 'owner' ? '/host' : '/dashboard')
  }

  if (initialising) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-400 text-sm">Loading…</div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center py-16 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Image
            src="/images/logo_nt_ns.png"
            alt="Venlo"
            width={80}
            height={80}
            className="mx-auto mb-4"
          />
          <h1 className="text-3xl font-bold text-gray-900">Welcome to Venlo</h1>
          <p className="mt-2 text-gray-500 text-sm">One quick step to personalise your experience.</p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Your name
            </label>
            <input
              type="text"
              placeholder="Full name"
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              autoComplete="name"
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#452dfa] focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              How will you use Venlo?
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 'customer' as UserRole, icon: Search, label: 'Find a venue' },
                { value: 'owner' as UserRole, icon: Building2, label: 'List my space' },
              ].map(({ value, icon: Icon, label }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRole(value)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                    role === value
                      ? 'border-[#452dfa] bg-[#452dfa]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Icon
                    className={`h-6 w-6 ${role === value ? 'text-[#452dfa]' : 'text-gray-500'}`}
                  />
                  <span
                    className={`text-sm font-medium ${role === value ? 'text-[#452dfa]' : 'text-gray-700'}`}
                  >
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => void handleComplete()}
            disabled={loading}
            className="w-full rounded-lg bg-[#452dfa] p-3 text-white font-semibold hover:bg-[#3b26d4] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? 'Getting started…' : 'Get started'}
          </button>
        </div>
      </div>
    </main>
  )
}
