import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/'

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      const { data: { user } } = await supabase.auth.getUser()

      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role, full_name')
          .eq('id', user.id)
          .single()

        // New OAuth user — profile created by trigger but role may not be set
        if (!profile?.role) {
          return NextResponse.redirect(`${origin}/onboarding`)
        }

        if (next !== '/') {
          return NextResponse.redirect(`${origin}${next}`)
        }

        const destination = profile.role === 'owner' ? '/host' : '/dashboard'
        return NextResponse.redirect(`${origin}${destination}`)
      }
    }
  }

  return NextResponse.redirect(`${origin}/Login?error=auth_failed`)
}
