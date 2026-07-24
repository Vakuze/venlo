'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Building2, Search } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { createClient } from '@/lib/supabase/client'
import type { UserRole } from '@/lib/types'

export default function SignupPage() {
  const router = useRouter()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<UserRole>('customer')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const supabase = createClient()

  async function handleSignup() {
    setLoading(true)
    setError(null)

    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      setLoading(false)
      return
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName, role },
      },
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    router.push(role === 'owner' ? '/host' : '/dashboard')
    router.refresh()
  }

  async function handleGoogleSignup() {
    setLoading(true)
    setError(null)
    // Persist the intended role so /onboarding can read it after OAuth redirect
    localStorage.setItem('pending_role', role)

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />

      <main
        className="relative min-h-screen bg-cover bg-center flex items-center justify-center py-16"
        style={{ backgroundImage: "url('/images/login_background.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
          <Image
            src="/images/logo_nt_ns.png"
            alt="Venlo"
            width={100}
            height={100}
            className="mx-auto mb-1"
          />

          <h1 className="text-center text-3xl font-bold mt-3 mb-6">
            Create your account
          </h1>

          {/* Role selection */}
          <div className="grid grid-cols-2 gap-3 mb-6">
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

          {error && (
            <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form
            onSubmit={(e) => { e.preventDefault(); void handleSignup() }}
            className="space-y-4"
          >
            <input
              type="text"
              placeholder="Full name"
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              required
              autoComplete="name"
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#452dfa] focus:border-transparent transition"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#452dfa] focus:border-transparent transition"
            />
            <input
              type="password"
              placeholder="Password (min. 8 characters)"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              autoComplete="new-password"
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#452dfa] focus:border-transparent transition"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#452dfa] p-3 text-white font-semibold hover:bg-[#3b26d4] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating account…' : 'Create Account'}
            </button>
          </form>

          <div className="mt-5">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-sm text-gray-500">or</span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            <button
              onClick={handleGoogleSignup}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 h-12 rounded-xl border border-gray-300 bg-white shadow-sm hover:shadow-md transition-shadow disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Image src="/images/google-icon.svg" alt="Google" width={20} height={20} />
              <span className="text-sm font-medium text-gray-700">Continue with Google</span>
            </button>
          </div>

          <p className="mt-5 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link href="/Login" className="font-semibold text-[#452dfa] hover:underline">
              Log in
            </Link>
          </p>

          <p className="mt-4 text-center text-xs text-gray-400">
            By continuing you agree to our{' '}
            <Link href="/terms" className="underline">Terms of Service</Link>
            {' '}and{' '}
            <Link href="/privacy" className="underline">Privacy Policy</Link>.
          </p>
        </div>
      </main>

      <Footer />
    </>
  )
}
