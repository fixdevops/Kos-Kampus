import React, { useEffect } from 'react'
import {
  Bell, Building2, CalendarDays, CheckCircle2, Compass, Heart, Home,
  MapPin, MessageCircle, ShieldCheck, User, XCircle,
} from 'lucide-react'
import { AppProvider, useApp } from './store'
import Onboarding from './screens/Onboarding'
import Auth from './screens/Auth'
import HomeScreen from './screens/Home'
import Explore from './screens/Explore'
import Detail from './screens/Detail'
import Favorites from './screens/Favorites'
import Chat from './screens/Chat'
import Bookings from './screens/Bookings'
import Notifications from './screens/Notifications'
import Profile from './screens/Profile'
import AdminDashboard from './screens/AdminDashboard'
import OwnerDashboard from './screens/OwnerDashboard'

const SEARCHER_TABS = [
  { name: 'home', label: 'Beranda', icon: Home },
  { name: 'explore', label: 'Jelajah', icon: Compass },
  { name: 'favorites', label: 'Favorit', icon: Heart },
  { name: 'chat', label: 'Pesan', icon: MessageCircle },
  { name: 'profile', label: 'Profil', icon: User },
]

const OWNER_TABS = [
  { name: 'owner', label: 'Dashboard', icon: Building2 },
  { name: 'chat', label: 'Pesan', icon: MessageCircle },
  { name: 'bookings', label: 'Pemesanan', icon: CalendarDays },
  { name: 'explore', label: 'Katalog', icon: Compass },
  { name: 'profile', label: 'Profil', icon: User },
]

const ADMIN_TABS = [
  { name: 'admin', label: 'Dashboard', icon: ShieldCheck },
  { name: 'bookings', label: 'Pemesanan', icon: CalendarDays },
  { name: 'explore', label: 'Katalog', icon: Compass },
  { name: 'notifications', label: 'Notifikasi', icon: Bell },
  { name: 'profile', label: 'Profil', icon: User },
]

const sideFor = (role) => {
  const tabs = role === 'admin' ? ADMIN_TABS : role === 'pemilik' ? OWNER_TABS : [...SEARCHER_TABS, { name: 'bookings', label: 'Pemesanan', icon: CalendarDays }, { name: 'notifications', label: 'Notifikasi', icon: Bell }]
  return tabs
}

const roleHome = (role) => (role === 'admin' ? 'admin' : role === 'pemilik' ? 'owner' : 'home')

function Screen({ route, role }) {
  const name = route.name

  // Role guards: hiding navigation is not enough; block direct route access too.
  if (name === 'auth') return <Auth />
  if (name === 'admin') return role === 'admin' ? <AdminDashboard /> : null
  if (name === 'owner') return role === 'pemilik' ? <OwnerDashboard /> : null

  if (role === 'admin') {
    const allowed = ['admin', 'bookings', 'explore', 'detail', 'notifications', 'profile', 'auth']
    if (!allowed.includes(name)) return null
  } else if (role === 'pemilik') {
    const allowed = ['owner', 'chat', 'bookings', 'explore', 'detail', 'notifications', 'profile', 'auth']
    if (!allowed.includes(name)) return null
  } else {
    const allowed = ['home', 'explore', 'detail', 'favorites', 'chat', 'bookings', 'notifications', 'profile', 'auth']
    if (!allowed.includes(name)) return null
  }

  switch (name) {
    case 'explore': return <Explore />
    case 'detail': return <Detail />
    case 'favorites': return <Favorites />
    case 'chat': return <Chat />
    case 'bookings': return <Bookings />
    case 'notifications': return <Notifications />
    case 'profile': return <Profile />
    case 'admin': return <AdminDashboard />
    case 'owner': return <OwnerDashboard />
    case 'home': return <HomeScreen />
    default: return role === 'admin' ? <AdminDashboard /> : role === 'pemilik' ? <OwnerDashboard /> : <HomeScreen />
  }
}

function Shell() {
  const { onboarded, user, route, switchTab, navigate, goBack, canGoBack, toast, notifications } = useApp()
  const role = user?.role || 'pencari'
  const tabs = role === 'admin' ? ADMIN_TABS : role === 'pemilik' ? OWNER_TABS : SEARCHER_TABS
  const hideNav = route.name === 'detail' || route.name === 'auth' || (route.name === 'chat' && !!route.params?.id)
  const unread = notifications.filter((n) => !n.read).length

  useEffect(() => {
    import('@capacitor/status-bar').then(({ StatusBar, Style }) => {
      StatusBar.setBackgroundColor({ color: '#0B6E5E' }).catch(() => {})
      StatusBar.setStyle({ style: Style.Light }).catch(() => {})
    }).catch(() => {})
  }, [])

  useEffect(() => {
    import('@capacitor/app').then(({ App }) => {
      App.addListener('backButton', ({ canGoBack: nativeCanGoBack }) => {
        if (canGoBack) goBack()
        else if (nativeCanGoBack) window.history.back()
        else App.exitApp().catch(() => {})
      })
    }).catch(() => {})
  }, [canGoBack, goBack])

  if (!onboarded) return <><Onboarding />{toast && <Toast toast={toast} />}</>
  if (route.name === 'auth') return <><Screen route={route} />{toast && <Toast toast={toast} />}</>

  const roleLabel = role === 'admin' ? 'Admin' : role === 'pemilik' ? 'Pemilik Kos' : 'Pencari Kos'

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => switchTab(roleHome(role))}><span className="brand-mark">K</span> KOS<em>KAMPUS</em></button>
        {sideFor(role).map((t) => {
          const Icon = t.icon
          const active = route.name === t.name
          return (
            <button key={t.name} className={`nav-link ${active ? 'active' : ''}`} onClick={() => switchTab(t.name)}>
              <Icon size={19} /> {t.label}
              {t.name === 'notifications' && unread > 0 && <span className="badge" style={{ marginLeft: 'auto' }}>{unread}</span>}
            </button>
          )
        })}
        <div className="side-foot">
          <div className="row">
            <span className="avatar">{user ? (user.initials || user.name.slice(0, 2).toUpperCase()) : <User size={16} />}</span>
            <div className="grow" style={{ minWidth: 0 }}>
              <strong className="small" style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user ? user.name : 'Tamu'}</strong>
              <span className="tiny muted">{user ? roleLabel : 'Belum masuk'}</span>
            </div>
          </div>
          <p className="tiny muted" style={{ marginTop: 12 }}>© 2026 KOSKAMPUS · v1.0.0</p>
        </div>
      </aside>

      <div className="main-wrap">
        <header className="topbar">
          <button className="brand" onClick={() => switchTab(roleHome(role))}><span className="brand-mark">K</span> KOS<em>KAMPUS</em></button>
          <div className="grow" />
          <button className="chip soft" onClick={() => navigate('explore', { city: 'Bojonegoro Kota' })} style={{ fontSize: 11 }}>
            <MapPin size={12} /> Indonesia
          </button>
          <span className="badge gray role-badge">{roleLabel}</span>
          <button className="icon-btn" onClick={() => navigate('notifications')} aria-label="Notifikasi">
            <Bell size={19} />{unread > 0 && <span className="badge-dot" />}
          </button>
          <button className="avatar" onClick={() => switchTab('profile')} aria-label="Profil">
            {user ? (user.initials || user.name.slice(0, 2).toUpperCase()) : <User size={17} />}
          </button>
        </header>
        <Screen route={route} role={role} />
      </div>

      {!hideNav && (
        <nav className="bottom-nav">
          {tabs.map((t) => {
            const Icon = t.icon
            const active = route.name === t.name
            return (
              <button key={t.name} className={`nav-item ${active ? 'active' : ''}`} onClick={() => switchTab(t.name)}>
                <Icon size={21} strokeWidth={active ? 2.5 : 2} />
                <span>{t.label}</span>
              </button>
            )
          })}
        </nav>
      )}

      {toast && <Toast toast={toast} />}
    </div>
  )
}

function Toast({ toast }) {
  return (
    <div className={`toast ${toast.type}`} key={toast.id} role="status">
      {toast.type === 'error' ? <XCircle size={17} /> : <CheckCircle2 size={17} />}
      {toast.message}
    </div>
  )
}

export default function App() {
  return <AppProvider><Shell /></AppProvider>
}
