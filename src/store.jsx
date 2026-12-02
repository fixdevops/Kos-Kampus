import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { CAMPUSES, INITIAL_NOTIFICATIONS, KOSTS, getCampus, replaceKosts } from './data'
import { fetchVerifiedKosts, supabase } from './supabase'
import { clearPendingSupabase, exchangeSupabaseCallback, readPendingSupabase, supabaseSignOut } from './supabaseAuth'

const AppContext = createContext(null)

function load(key, fallback) {
  try {
    const raw = localStorage.getItem('koskampus:' + key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function save(key, value) {
  try { localStorage.setItem('koskampus:' + key, JSON.stringify(value)) } catch { /* storage unavailable */ }
}

const now = () => new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
const uid = () => Math.random().toString(36).slice(2, 10)

const AUTO_REPLIES = [
  'Halo! Terima kasih sudah menghubungi kami. Kamar masih tersedia kok 😊',
  'Boleh booking kapan saja ya. untuk detail biaya bisa dilihat di halaman kost.',
  'Silakan datang survei dulu kalau mau, kami siap bantu!',
  'Untuk pembayaran bisa DP dulu sisanya saat masuk kamar.',
]

export function AppProvider({ children }) {
  const [onboarded, setOnboarded] = useState(() => load('onboarded', false))
  const [user, setUser] = useState(() => load('user', null))
  const [favorites, setFavorites] = useState(() => load('favorites', []))
  const [bookings, setBookings] = useState(() => load('bookings', []))
  const [listings, setListings] = useState(() => load('listings', []))
  const [chats, setChats] = useState(() => load('chats', {}))
  const [notifications, setNotifications] = useState(() => load('notifications', INITIAL_NOTIFICATIONS))
  const [darkMode, setDarkMode] = useState(() => load('darkMode', false))
  const [notifEnabled, setNotifEnabled] = useState(() => load('notifEnabled', true))
  const [recentSearches, setRecentSearches] = useState(() => load('recentSearches', []))
  const [toast, setToast] = useState(null)
  const [kostsVersion, setKostsVersion] = useState(0)
  const toastTimer = useRef(null)

  const [history, setHistory] = useState([{ name: 'home', params: {} }])
  const route = history[history.length - 1]

  useEffect(() => save('onboarded', onboarded), [onboarded])
  useEffect(() => save('user', user), [user])
  useEffect(() => save('favorites', favorites), [favorites])
  useEffect(() => save('bookings', bookings), [bookings])
  useEffect(() => save('listings', listings), [listings])
  useEffect(() => save('chats', chats), [chats])
  useEffect(() => save('notifications', notifications), [notifications])
  useEffect(() => save('darkMode', darkMode), [darkMode])
  useEffect(() => save('notifEnabled', notifEnabled), [notifEnabled])
  useEffect(() => save('recentSearches', recentSearches), [recentSearches])

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
  }, [darkMode])

  // Optional production backend: use Supabase verified kosts when configured;
  // keep bundled Bojonegoro data as offline/fallback seed.
  useEffect(() => {
    let active = true
    fetchVerifiedKosts().then((rows) => {
      if (!active || !rows?.length) return
      replaceKosts(rows)
      setKostsVersion((v) => v + 1)
    }).catch(() => {})
    return () => { active = false }
  }, [])

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: uid() })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const navigate = useCallback((name, params = {}) => {
    setHistory((h) => (h[h.length - 1].name === name && JSON.stringify(h[h.length - 1].params) === JSON.stringify(params) ? h : [...h, { name, params }]))
  }, [])
  const goBack = useCallback(() => setHistory((h) => (h.length > 1 ? h.slice(0, -1) : h)), [])
  const switchTab = useCallback((name) => setHistory([{ name, params: {} }]), [])
  const canGoBack = history.length > 1

  const roleHome = (role) => (role === 'admin' ? 'admin' : role === 'pemilik' ? 'owner' : 'home')

  const login = useCallback((data) => {
    const role = data.role || 'pencari'
    const profile = {
      id: data.id || '',
      name: data.name || (role === 'admin' ? 'Admin KOSKAMPUS' : role === 'pemilik' ? 'Ibu Sari' : 'Mahasiswa KOSKAMPUS'),
      email: data.email || `${role}@koskampus.id`,
      phone: data.phone || '0812-0000-0000',
      campus: data.campus || 'Universitas Bojonegoro (UNIGORO)',
      role,
      provider: data.provider || 'local',
      photo: data.photo || '',
      googleId: data.googleId || data.id || '',
      initials: (data.name || 'MK').split(' ').map((s) => s[0]).join('').slice(0, 2).toUpperCase(),
    }
    setUser(profile)
    setOnboarded(true)
    showToast(`Selamat datang, ${profile.name.split(' ')[0]}!`)
    switchTab(roleHome(role))
  }, [showToast, switchTab])

  const syncSupabaseUser = useCallback(async (user) => {
    if (!supabase || !user) return

    let profile = null
    try {
      const { data } = await supabase
        .from('profiles')
        .select('name,email,phone,role,campus_id,avatar_url')
        .eq('id', user.id)
        .maybeSingle()
      profile = data
    } catch { /* profile row may not exist yet */ }

    const pending = readPendingSupabase()
    const campusId = profile?.campus_id
    const campusFromDb = CAMPUSES.find((c) => c.id === campusId)
    const name = profile?.name || user.user_metadata?.full_name || user.user_metadata?.name || user.email || 'Pengguna Google'
    const role = ['pencari', 'pemilik', 'admin'].includes(pending.role || profile?.role || '')
      ? (pending.role || profile.role)
      : 'pencari'
    const campus = pending.campus || campusFromDb?.name || 'Universitas Bojonegoro (UNIGORO)'

    login({
      id: user.id,
      name,
      email: profile?.email || user.email || '',
      phone: profile?.phone || '',
      campus,
      role,
      provider: 'supabase-google',
      photo: profile?.avatar_url || user.user_metadata?.avatar_url || user.user_metadata?.picture || '',
      googleId: user.id,
    })
    clearPendingSupabase()
  }, [login])

  // Supabase Google login: sync real Supabase Auth session + profiles row.
  useEffect(() => {
    if (!supabase) return

    let disposed = false
    let listenerHandle = null
    let subscription = null

    const safeSync = async (session) => {
      if (!disposed && session?.user) await syncSupabaseUser(session.user)
    }

    supabase.auth.getSession().then(({ data }) => safeSync(data.session)).catch(() => {})
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') {
        if (!disposed) { setUser(null); setOnboarded(true) }
        return
      }
      if (event === 'SIGNED_IN' || event === 'INITIAL_SESSION' || event === 'USER_UPDATED' || event === 'TOKEN_REFRESHED') {
        safeSync(session)
      }
    })
    subscription = data.subscription

    ;(async () => {
      try {
        const { App } = await import('@capacitor/app')
        listenerHandle = await App.addListener('appUrlOpen', async ({ url }) => {
          try { await exchangeSupabaseCallback(url) } catch { /* invalid callback ignored */ }
        })
      } catch { /* web-only fallback */ }
    })()

    return () => {
      disposed = true
      subscription?.unsubscribe()
      listenerHandle?.remove?.()
    }
  }, [syncSupabaseUser])

  const setRole = useCallback((role) => {
    setUser((u) => {
      if (!u) return u
      // Admin access cannot be self-granted. Admin can switch demo roles only if already admin.
      if (role === 'admin' && u.role !== 'admin') return u
      if (u.role !== 'admin' && u.role !== role && role === 'pemilik' && u.provider === 'supabase-google') return u
      return { ...u, role }
    })
    switchTab(roleHome(role))
    showToast(`Peran diubah ke ${role === 'pencari' ? 'Pencari Kos' : role === 'pemilik' ? 'Pemilik Kos' : 'Admin'}`)
  }, [showToast, switchTab])

  const logout = useCallback(() => {
    supabaseSignOut().catch(() => {})
    setUser(null)
    switchTab('home')
    showToast('Kamu sudah keluar akun')
  }, [showToast, switchTab])

  const updateProfile = useCallback((data) => {
    let snapshot = null
    setUser((u) => {
      if (!u) return u
      snapshot = u
      return { ...u, ...data, initials: (data.name || u.name).split(' ').map((s) => s[0]).join('').slice(0, 2).toUpperCase() }
    })

    if (supabase && snapshot?.id) {
      const selectedCampus = getCampus(data.campus)
      supabase.from('profiles').update({
        name: data.name || snapshot.name,
        phone: data.phone ?? snapshot.phone ?? '',
        campus_id: selectedCampus?.id || null,
      }).eq('id', snapshot.id).then(() => {}).catch(() => {})
    }
    showToast('Profil berhasil diperbarui')
  }, [showToast])

  const toggleFavorite = useCallback((id) => {
    if (user?.role !== 'pencari') return
    setFavorites((f) => {
      const exists = f.includes(id)
      showToast(exists ? 'Dihapus dari favorit' : 'Disimpan ke favorit')
      return exists ? f.filter((x) => x !== id) : [...f, id]
    })
  }, [showToast, user?.role])

  const addBooking = useCallback((kost, detail) => {
    if (user?.role !== 'pencari') {
      showToast('Fitur pemesanan kost hanya untuk pencari kos', 'error')
      return null
    }
    const booking = {
      id: 'BK' + Date.now().toString().slice(-6),
      kostId: kost.id,
      kostName: kost.name,
      kostImage: kost.images[0],
      area: kost.area,
      price: kost.price,
      checkIn: detail.checkIn,
      duration: detail.duration,
      payment: detail.payment,
      status: 'Menunggu Konfirmasi',
      createdAt: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    }
    setBookings((b) => [booking, ...b])
    showToast('Pemesanan berhasil dibuat')
    return booking
  }, [showToast, user?.role])

  const cancelBooking = useCallback((id) => {
    if (user?.role !== 'pencari') return
    setBookings((b) => b.map((x) => (x.id === id ? { ...x, status: 'Dibatalkan' } : x)))
    showToast('Pemesanan dibatalkan')
  }, [showToast, user?.role])

  const updateBookingStatus = useCallback((id, status) => {
    if (user?.role !== 'pemilik' && user?.role !== 'admin') return
    setBookings((b) => b.map((x) => (x.id === id ? { ...x, status } : x)))
    showToast(`Pemesanan ${status.toLowerCase()}`)
  }, [showToast, user?.role])

  const addListing = useCallback((data) => {
    if (user?.role !== 'pemilik') {
      showToast('Fitur tambah kost hanya untuk pemilik kos', 'error')
      return null
    }
    const listing = {
      id: 'own-' + Date.now().toString().slice(-6),
      name: data.name,
      type: data.type,
      city: data.city,
      area: data.address,
      address: data.address,
      price: Number(data.price),
      rating: 0,
      reviews: 0,
      size: data.size || '3 x 3 m',
      available: Number(data.available || 1),
      distance: '0.5 km dari Kampus',
      landmark: data.landmark || 'Kampus terdekat',
      images: [data.image || KOSTS[0].images[0]],
      facilities: data.facilities || ['WiFi', 'Kasur', 'Lemari'],
      description: data.description || 'Kost baru yang terdaftar di KOSKAMPUS.',
      rules: ['Tidak diperbolehkan membawa tamu menginap', 'Wajib menjaga kebersihan'],
      badges: ['Baru'],
      owner: { name: 'Saya', phone: '0812-0000-0000', color: '#0B6E5E', since: '2026' },
      coords: { lat: -6.2, lng: 106.8 },
    }
    setListings((l) => [listing, ...l])
    showToast('Kost baru berhasil ditambahkan')
    return listing
  }, [showToast, user?.role])

  const sendMessage = useCallback((kostId, text) => {
    if (!text.trim()) return
    if (user?.role !== 'pencari' && user?.role !== 'pemilik') return
    const message = { id: uid(), from: 'me', text: text.trim(), time: now() }
    setChats((c) => ({ ...c, [kostId]: [...(c[kostId] || []), message] }))
    setTimeout(() => {
      const reply = { id: uid(), from: 'owner', text: AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)], time: now() }
      setChats((c) => ({ ...c, [kostId]: [...(c[kostId] || []), reply] }))
    }, 1100)
  }, [user?.role])

  const markRead = useCallback((id) => {
    setNotifications((n) => n.map((x) => (x.id === id ? { ...x, read: true } : x)))
  }, [])
  const markAllRead = useCallback(() => {
    setNotifications((n) => n.map((x) => ({ ...x, read: true })))
    showToast('Semua notifikasi ditandai dibaca')
  }, [showToast])

  const addRecentSearch = useCallback((term) => {
    if (!term.trim()) return
    setRecentSearches((r) => [term.trim(), ...r.filter((x) => x.toLowerCase() !== term.trim().toLowerCase())].slice(0, 6))
  }, [])

  const value = useMemo(() => ({
    onboarded, setOnboarded, user, login, logout, updateProfile, setRole,
    favorites, toggleFavorite, bookings, addBooking, cancelBooking, updateBookingStatus,
    listings, addListing,
    chats, sendMessage, notifications, markRead, markAllRead,
    darkMode, setDarkMode, notifEnabled, setNotifEnabled,
    recentSearches, addRecentSearch,
    toast, showToast, route, navigate, goBack, switchTab, canGoBack,
    kosts: KOSTS, kostsVersion,
  }), [onboarded, user, login, logout, updateProfile, setRole, favorites, toggleFavorite, bookings, addBooking, cancelBooking, updateBookingStatus,
    listings, addListing, chats, sendMessage, notifications, markRead, markAllRead, darkMode, notifEnabled, recentSearches, addRecentSearch,
    toast, showToast, route, navigate, goBack, switchTab, canGoBack, kostsVersion])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp harus dipakai di dalam AppProvider')
  return ctx
}
