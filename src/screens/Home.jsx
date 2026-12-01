import React, { useMemo, useState } from 'react'
import {
  BadgeCheck, Bell, Building2, Gift, GraduationCap, Heart, House, MapPin,
  Search, ShieldCheck, Snowflake, UserRound, Users, Wallet, Wifi,
} from 'lucide-react'
import { useApp } from '../store'
import { CAMPUSES, CITIES, KOSTS, PROMOS } from '../data'
import { SectionHead } from '../components/UI'
import KostCard from '../components/KostCard'
import { openExternal, mapsUrl } from '../utils'

const QUICK = [
  { label: 'Semua', icon: House, type: 'Semua' },
  { label: 'Putri', icon: UserRound, type: 'Putri' },
  { label: 'Putra', icon: UserRound, type: 'Putra' },
  { label: 'Apartemen', icon: Building2, type: 'Apartemen' },
  { label: 'Murah', icon: Wallet, type: 'murah' },
  { label: 'AC', icon: Snowflake, type: 'AC' },
  { label: 'Terverifikasi', icon: BadgeCheck, type: 'verified' },
  { label: 'Promo', icon: Gift, type: 'promo' },
]

const PROMO_ICONS = { gift: Gift, wifi: Wifi, wallet: Wallet }

export default function Home() {
  const { navigate, switchTab, user, notifications, recentSearches, addRecentSearch, showToast } = useApp()
  const [search, setSearch] = useState('')
  const unread = notifications.filter((n) => !n.read).length

  const recommended = useMemo(() => [...KOSTS].sort((a, b) => b.rating - a.rating).slice(0, 6), [])
  const nearby = useMemo(() => [...KOSTS].sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance)).slice(0, 4), [])

  const doSearch = (term = search) => {
    navigate('explore', { search: term, campus: user?.campus || 'Semua Kampus', type: 'Semua' })
    addRecentSearch(term)
  }

  const openQuick = (item) => {
    if (item.type === 'murah') return navigate('explore', { sort: 'harga-asc' })
    if (item.type === 'AC') return navigate('explore', { facility: 'AC' })
    if (item.type === 'verified') return navigate('explore', { verified: true })
    if (item.type === 'promo') return navigate('explore', { promo: true })
    navigate('explore', { type: item.type })
  }

  const hour = new Date().getHours()
  const greeting = hour < 11 ? 'Selamat pagi' : hour < 15 ? 'Selamat siang' : hour < 18 ? 'Selamat sore' : 'Selamat malam'

  return (
    <div className="page">
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: 14 }}>
        <div>
          <div className="tiny muted kicker">KOSTKAMPUS / BERANDA</div>
          <h1 style={{ fontSize: 19, fontWeight: 800, letterSpacing: '-.5px', marginTop: 3 }}>
            {greeting}{user ? `, ${user.name.split(' ')[0]}` : ''}
          </h1>
        </div>
        <button className="icon-btn" onClick={() => navigate('notifications')} aria-label="Notifikasi">
          <Bell size={19} />{unread > 0 && <span className="badge-dot" />}
        </button>
      </div>

      <div className="hero">
        <span className="badge">{KOSTS.length} kost terverifikasi</span>
        <h1 style={{ marginTop: 12 }}>Temukan kost nyaman<br />dekat kampusmu.</h1>
        <p>Bandingkan harga, fasilitas, dan jarak dalam satu tempat.</p>
        <div className="hero-search">
          <Search size={18} color="#6E817B" />
          <input
            placeholder="Cari nama kost atau area kampus..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && doSearch()}
          />
          <button onClick={() => doSearch()} aria-label="Cari"><Search size={19} /></button>
        </div>
        {recentSearches.length > 0 && (
          <div className="row wrap" style={{ marginTop: 10, position: 'relative', zIndex: 1 }}>
            <span className="tiny" style={{ color: 'rgba(255,255,255,.8)' }}>Terakhir:</span>
            {recentSearches.slice(0, 3).map((r) => (
              <button key={r} className="badge" style={{ background: 'rgba(255,255,255,.18)', color: '#fff' }} onClick={() => doSearch(r)}>{r}</button>
            ))}
          </div>
        )}
      </div>

      <div className="section">
        <SectionHead title="Jelajahi pilihan" subtitle="Pencarian populer sesuai kebutuhanmu" />
        <div className="quick-grid">
          {QUICK.map((q) => {
            const Icon = q.icon
            return (
              <button key={q.label} className="quick-item" onClick={() => openQuick(q)}>
                <span className="quick-icon"><Icon size={20} /></span>
                <span>{q.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="section">
        <SectionHead title="Promo spesial" subtitle="Hemat lebih banyak bulan ini" action="Lihat semua" onAction={() => navigate('notifications')} />
        <div className="promo-scroll">
          {PROMOS.map((p) => {
            const Icon = PROMO_ICONS[p.icon] || Gift
            return (
              <button key={p.id} className="promo" onClick={() => { showToast(`Kode ${p.tag} tersedia`); navigate('explore', { promo: true }) }}>
                <h3>{p.title}</h3>
                <p>{p.subtitle}</p>
                <span className="promo-tag">{p.tag}</span>
                <Icon className="promo-icon" size={74} strokeWidth={1.2} />
              </button>
            )
          })}
        </div>
      </div>

      <div className="section">
        <SectionHead title="Rekomendasi untukmu" subtitle="Kost dengan rating tertinggi bulan ini" action="Lihat semua" onAction={() => switchTab('explore')} />
        <div className="hscroll">{recommended.map((k) => <KostCard key={k.id} kost={k} horizontal />)}</div>
      </div>

      <div className="section">
        <SectionHead title="Paling dekat kampus" subtitle="Hemat waktu perjalanan setiap hari" action="Lihat peta" onAction={() => openExternal(mapsUrl(KOSTS[0]))} />
        <div className="card pad">
          {nearby.map((k, i) => (
            <button key={k.id} className="list-row" onClick={() => navigate('detail', { id: k.id })}>
              <span className="ri" style={{ background: i % 2 ? '#FFF3DC' : 'var(--primary-soft)', color: i % 2 ? '#B45309' : 'var(--primary)' }}>
                {i % 2 ? <Building2 size={18} /> : <GraduationCap size={18} />}
              </span>
              <span className="rt">
                <strong>{k.name}</strong>
                <small className="row" style={{ marginTop: 3 }}><MapPin size={10} /> {k.area} · {k.distance}</small>
              </span>
              <span className="bold" style={{ fontSize: 12, color: 'var(--primary)' }}>Rp{(k.price / 1000000).toFixed(2)}jt</span>
            </button>
          ))}
        </div>
      </div>

      <div className="section card pad" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div className="center"><div className="row" style={{ justifyContent: 'center', color: 'var(--primary)' }}><ShieldCheck size={20} /></div><strong className="small">Terverifikasi</strong><p className="tiny muted">Pemilik & kamar sudah dicek</p></div>
        <div className="center"><div className="row" style={{ justifyContent: 'center', color: 'var(--primary)' }}><Users size={20} /></div><strong className="small">Komunitas</strong><p className="tiny muted">Ulasan mahasiswa nyata</p></div>
        <div className="center"><div className="row" style={{ justifyContent: 'center', color: 'var(--primary)' }}><Heart size={20} /></div><strong className="small">Simpan Favorit</strong><p className="tiny muted">Bandingkan kapan saja</p></div>
        <div className="center"><div className="row" style={{ justifyContent: 'center', color: 'var(--primary)' }}><MapPin size={20} /></div><strong className="small">Lokasi Akurat</strong><p className="tiny muted">Dekat kampus impianmu</p></div>
      </div>

      <div className="section">
        <SectionHead title="Kampus di Bojonegoro" subtitle="13 perguruan tinggi — pilih kampus untuk kost terdekat" />
        <div className="chip-scroll">
          {CAMPUSES.map((c) => (
            <button key={c.id} className="chip soft" onClick={() => navigate('explore', { campus: c.name })}>{c.short}</button>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="chip-scroll">
          {CITIES.slice(0, 7).map((c) => (
            <button key={c} className="chip soft" onClick={() => navigate('explore', { city: c })}>{c}</button>
          ))}
        </div>
      </div>
    </div>
  )
}
