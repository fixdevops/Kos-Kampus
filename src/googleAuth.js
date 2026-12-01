import { Capacitor } from '@capacitor/core'

const WEB_CLIENT_ID = import.meta.env.VITE_GOOGLE_WEB_CLIENT_ID || ''
const ANDROID_CLIENT_ID = import.meta.env.VITE_GOOGLE_ANDROID_CLIENT_ID || ''
const REDIRECT_URI = 'com.koskampus.app:/oauth2redirect'

export const googleConfig = {
  webConfigured: Boolean(WEB_CLIENT_ID),
  androidConfigured: Boolean(ANDROID_CLIENT_ID),
  configured: Capacitor.isNativePlatform() ? Boolean(ANDROID_CLIENT_ID) : Boolean(WEB_CLIENT_ID),
  mode: Capacitor.isNativePlatform() ? 'android' : 'web',
}

function loadGoogleScript() {
  return new Promise((resolve, reject) => {
    if (window.google?.accounts?.oauth2) return resolve(window.google)
    const existing = document.querySelector('script[data-google-gis]')
    if (existing) {
      existing.addEventListener('load', () => resolve(window.google), { once: true })
      existing.addEventListener('error', () => reject(new Error('Gagal memuat layanan Google')), { once: true })
      return
    }
    const script = document.createElement('script')
    script.src = 'https://accounts.google.com/gsi/client'
    script.async = true
    script.defer = true
    script.dataset.googleGis = 'true'
    script.onload = () => resolve(window.google)
    script.onerror = () => reject(new Error('Gagal memuat layanan Google. Periksa koneksi internet.'))
    document.head.appendChild(script)
  })
}

async function fetchGoogleProfile(accessToken) {
  const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  if (!res.ok) throw new Error('Gagal mengambil profil Google')
  const info = await res.json()
  return {
    name: info.name || info.email?.split('@')[0] || 'Pengguna Google',
    email: info.email,
    photo: info.picture,
    provider: 'google',
    googleId: info.sub,
  }
}

function signInWeb() {
  return new Promise((resolve, reject) => {
    loadGoogleScript().then((google) => {
      const client = google.accounts.oauth2.initTokenClient({
        client_id: WEB_CLIENT_ID,
        scope: 'openid email profile',
        callback: async (token) => {
          if (token.error) return reject(new Error(token.error_description || 'Login Google dibatalkan'))
          try { resolve(await fetchGoogleProfile(token.access_token)) } catch (err) { reject(err) }
        },
        error_callback: (err) => reject(new Error(err?.type === 'popup_closed_by_user' ? 'Login Google dibatalkan' : 'Login Google gagal')),
      })
      client.requestAccessToken()
    }).catch(reject)
  })
}

function randomString(length = 24) {
  const bytes = new Uint8Array(length)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~'[b % 66]).join('')
}

async function pkceChallenge(verifier) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))
  return btoa(String.fromCharCode(...new Uint8Array(digest)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

async function signInAndroid() {
  const { Browser } = await import('@capacitor/browser')
  const { App } = await import('@capacitor/app')
  const verifier = randomString()
  const state = randomString(16)
  const challenge = await pkceChallenge(verifier)
  const authUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth')
  authUrl.searchParams.set('client_id', ANDROID_CLIENT_ID)
  authUrl.searchParams.set('redirect_uri', REDIRECT_URI)
  authUrl.searchParams.set('response_type', 'code')
  authUrl.searchParams.set('scope', 'openid email profile')
  authUrl.searchParams.set('code_challenge', challenge)
  authUrl.searchParams.set('code_challenge_method', 'S256')
  authUrl.searchParams.set('state', state)
  authUrl.searchParams.set('prompt', 'select_account')

  return new Promise((resolve, reject) => {
    let listener = null
    let settled = false
    const finish = (err, value) => {
      if (settled) return
      settled = true
      listener?.remove?.()
      Browser.close().catch(() => {})
      err ? reject(err) : resolve(value)
    }
    App.addListener('appUrlOpen', async ({ url }) => {
      if (!url.startsWith(REDIRECT_URI)) return
      const params = new URL(url).searchParams
      if (params.get('state') !== state) return finish(new Error('Login Google gagal: state tidak cocok'))
      const code = params.get('code')
      if (!code) return finish(new Error(params.get('error_description') || 'Login Google dibatalkan'))
      try {
        const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            client_id: ANDROID_CLIENT_ID,
            code,
            code_verifier: verifier,
            grant_type: 'authorization_code',
            redirect_uri: REDIRECT_URI,
          }).toString(),
        })
        if (!tokenRes.ok) throw new Error('Gagal memverifikasi akun Google')
        const tokens = await tokenRes.json()
        finish(null, await fetchGoogleProfile(tokens.access_token))
      } catch (err) { finish(err) }
    }).then((handle) => { listener = handle })
    Browser.open({ url: authUrl.toString(), toolbarColor: '#0B6E5E' }).catch((err) => finish(err))
  })
}

export async function signInWithGoogle() {
  if (Capacitor.isNativePlatform()) {
    if (!ANDROID_CLIENT_ID) throw new Error('Google Android Client ID belum dikonfigurasi')
    return signInAndroid()
  }
  if (!WEB_CLIENT_ID) throw new Error('Google Web Client ID belum dikonfigurasi')
  return signInWeb()
}

export function demoGoogleProfile() {
  return {
    name: 'Pengguna Google',
    email: 'pengguna.google@gmail.com',
    photo: '',
    provider: 'google-demo',
    googleId: 'demo-google',
  }
}
