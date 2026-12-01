import { Capacitor } from '@capacitor/core'
import { supabase } from './supabase'

const PENDING_ROLE_KEY = 'koskampus:pending-supabase-role'
const PENDING_CAMPUS_KEY = 'koskampus:pending-supabase-campus'
const NATIVE_CALLBACK = 'com.koskampus.app://auth-callback'

export async function signInWithSupabaseGoogle({ role = 'pencari', campus = '' } = {}) {
  if (!supabase) throw new Error('Supabase belum dikonfigurasi')

  const native = Capacitor.isNativePlatform()
  const redirectTo = native ? NATIVE_CALLBACK : `${window.location.origin}${window.location.pathname}`

  try {
    localStorage.setItem(PENDING_ROLE_KEY, role)
    localStorage.setItem(PENDING_CAMPUS_KEY, campus || '')
  } catch { /* storage unavailable */ }

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo,
      skipBrowserRedirect: native,
    },
  })
  if (error) throw error

  if (native && data?.url) {
    const { Browser } = await import('@capacitor/browser')
    await Browser.open({ url: data.url })
  }

  return data
}

export async function supabaseSignOut() {
  if (!supabase) return
  await supabase.auth.signOut()
}

export function readPendingSupabase() {
  try {
    return {
      role: localStorage.getItem(PENDING_ROLE_KEY) || '',
      campus: localStorage.getItem(PENDING_CAMPUS_KEY) || '',
    }
  } catch {
    return { role: '', campus: '' }
  }
}

export function clearPendingSupabase() {
  try {
    localStorage.removeItem(PENDING_ROLE_KEY)
    localStorage.removeItem(PENDING_CAMPUS_KEY)
  } catch { /* storage unavailable */ }
}

export async function exchangeSupabaseCallback(url) {
  if (!supabase) return
  if (!url || !(url.includes('auth-callback') || url.includes('oauth2redirect'))) return
  const { error } = await supabase.auth.exchangeCodeForSession(url)
  if (error) throw error
}
