import React, { useEffect, useState } from 'react'
import {
  ArrowLeft, CalendarDays, Camera, Check, ChevronRight, CreditCard, GraduationCap, Heart,
  MapPin, MessageCircle, Phone, Ruler, Share2, ShieldCheck, Star, Users, X,
} from 'lucide-react'
import { useApp } from '../store'
import { KOSTS, REVIEWS, TYPES } from '../data'
import { openExternal, rupiah, shareApp, todayISO } from '../utils'
import { FacilityIcon, Modal, Rating, SafeImage } from '../components/UI'
import KostMap from '../components/KostMap'

const DURATIONS = [1, 3, 6, 12]
const PAYMENTS = ['Transfer Bank', 'KOSKAMPUS Pay', 'Tunai di Lokasi']

export default function Detail() {
  const { route, goBack, navigate, favorites, toggleFavorite, addBooking, showToast, user } = useApp()
  const kost = KOSTS.find((k) => k.id === route.params?.id) || KOSTS[0]
  const canBook = user?.role === 'pencari'
  const canFavorite = user?.role === 'pencari'
  const canChat = user?.role === 'pencari' || user?.role === 'pemilik'
  const [image, setImage] = useState(0)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [checkIn, setCheckIn] = useState(todayISO())
  const [duration, setDuration] = useState(1)
  const [payment, setPayment] = useState(PAYMENTS[0])
  const [rulesOpen, setRulesOpen] = useState(false)
  const liked = favorites.includes(kost.id)
  const reviews = REVIEWS[kost.id] || REVIEWS.default

  useEffect(() => { setImage(0) }, [kost.id])

  const tapHaptic = () => import('@capacitor/haptics').then(({ Haptics }) => Haptics.impact({ style: 'Light' })).catch(() => {})

  const confirmBooking = () => {
    if (!canBook) return
    const booking = addBooking(kost, { checkIn, duration, payment })
    setBookingOpen(false)
    if (booking) navigate('bookings')
  }

  return (
    <div className="page detail-page">
      <div className="detail-hero">
        <SafeImage src={kost.images[image]} alt={kost.name} />
        <div className="grad" />
        <div className="hero-actions">
          <button className="round-btn" onClick={goBack} aria-label="Kembali"><ArrowLeft size={19} /></button>
          <div className="row" style={{ gap: 8 }}>
            <button className="round-btn" onClick={() => { shareApp(kost.name, `Lihat ${kost.name} di KOSKAMPUS — ${rupiah(kost.price)}/bulan`); tapHaptic() }} aria-label="Bagikan"><Share2 size={18} /></button>
            {canFavorite && (
              <button className="round-btn" onClick={() => { toggleFavorite(kost.id); tapHaptic() }} aria-label="Favorit">
                <Heart size={18} color={liked ? '#E5484D' : '#13241F'} fill={liked ? '#E5484D' : 'none'} />
              </button>
            )}
          </div>
        </div>
        <div className="gallery-thumbs">
          {kost.images.map((src, i) => (
            <button key={src} className={i === image ? 'active' : ''} onClick={() => setImage(i)}>
              <SafeImage src={src} alt={`Foto ${i + 1}`} />
            </button>
          ))}
        </div>
        <span className="photo-count" style={{ bottom: 14 }}><Camera size={11} /> {image + 1}/{kost.images.length}</span>
      </div>

      <div className="card detail-card pad">
        <div className="row wrap" style={{ gap: 6 }}>
          {kost.badges.map((b) => <span key={b} className={`badge ${b === 'Promo' ? 'orange' : ''}`}><ShieldCheck size={11} /> {b}</span>)}
          <span className="badge gray">{kost.type}</span>
        </div>
        <h1 className="detail-title" style={{ marginTop: 9 }}>{kost.name}</h1>
        <div className="detail-meta">
          <span className="row small muted"><MapPin size={14} /> {kost.area}</span>
          <span className="row small"><Rating value={kost.rating} /> <span className="muted tiny">· {kost.reviews} ulasan</span></span>
        </div>
        <div className="detail-price-box">
          <div>
            <div className="tiny muted">Mulai dari</div>
            <div className="detail-price">{rupiah(kost.price)}<span className="small muted" style={{ fontWeight: 600 }}> /bulan</span></div>
          </div>
          <span className={`avail ${kost.available === 0 ? 'full' : ''}`}>{kost.available > 0 ? `${kost.available} kamar kosong` : 'Penuh'}</span>
        </div>
      </div>

      <div className="section">
        <div className="card pad">
          <h2 className="section-title" style={{ fontSize: 15 }}>Deskripsi kost</h2>
          <p className="small muted" style={{ lineHeight: 1.75, marginTop: 9 }}>{kost.description}</p>
          <div className="detail-meta" style={{ marginTop: 14 }}>
            <span className="badge gray"><Users size={11} /> {TYPES.find((t) => t === kost.type) || kost.type}</span>
            <span className="badge gray"><Ruler size={11} /> Ukuran kamar {kost.size}</span>
            <span className="badge gray"><GraduationCap size={11} /> {kost.landmark}</span>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="card pad">
          <h2 className="section-title" style={{ fontSize: 15 }}>Fasilitas ({kost.facilities.length})</h2>
          <div className="fac-list">
            {kost.facilities.map((f) => (
              <div className="fac-item" key={f}>
                <span className="fi"><FacilityIcon name={f} size={17} /></span>
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="section">
        <div className="card pad">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <h2 className="section-title" style={{ fontSize: 15 }}>Peraturan kost</h2>
            <button className="link" onClick={() => setRulesOpen(true)}>Detail <ChevronRight size={14} /></button>
          </div>
          <div className="rule-list">
            {kost.rules.slice(0, 3).map((r) => <div className="rule" key={r}><X size={14} /> {r}</div>)}
          </div>
        </div>
      </div>

      <div className="section">
        <div className="card pad">
          <h2 className="section-title" style={{ fontSize: 15 }}>Lokasi & sekitar</h2>
          <p className="small muted" style={{ marginTop: 6, lineHeight: 1.6 }}>{kost.address}</p>
          <p className="tiny muted" style={{ marginTop: 4 }}>Kampus terdekat: {kost.campus || kost.landmark}</p>
          <div className="section-head" style={{ marginTop: 12 }}>
            <div><span className="badge gray"><MapPin size={11} /> {kost.landmark}</span></div>
            <span className="badge gray">{kost.distance}</span>
          </div>
          <KostMap kost={kost} />
        </div>
      </div>

      <div className="section">
        <div className="card pad">
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <div><h2 className="section-title" style={{ fontSize: 15 }}>Ulasan penghuni</h2><p className="tiny muted">{kost.reviews} ulasan terverifikasi</p></div>
            <div className="row"><Star size={16} fill="var(--accent)" color="var(--accent)" /><strong>{kost.rating}</strong></div>
          </div>
          {reviews.map((r) => (
            <div className="review" key={r.name + r.date}>
              <span className="avatar">{r.initials}</span>
              <div className="review-body">
                <div className="row" style={{ justifyContent: 'space-between' }}>
                  <strong className="small">{r.name}</strong><span className="tiny muted">{r.date}</span>
                </div>
                <div className="row" style={{ gap: 1, margin: '3px 0 6px' }}>
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={11} fill={i < r.rating ? 'var(--accent)' : 'none'} color={i < r.rating ? 'var(--accent)' : 'var(--muted)'} />)}
                </div>
                <p className="small muted" style={{ lineHeight: 1.6 }}>{r.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="card pad">
          <h2 className="section-title" style={{ fontSize: 15 }}>Pemilik kost</h2>
          <div className="row" style={{ marginTop: 12 }}>
            <span className="avatar" style={{ background: kost.owner.color, color: '#fff', width: 46, height: 46, fontSize: 15 }}>{kost.owner.name.slice(0, 2).toUpperCase()}</span>
            <div className="grow">
              <strong className="small">{kost.owner.name}</strong>
              <p className="tiny muted">Bergabung sejak {kost.owner.since} · {kost.owner.phone}</p>
            </div>
            <button className="icon-btn" onClick={() => { openExternal(`tel:${kost.owner.phone.replace(/[^0-9+]/g, '')}`) }} aria-label="Telepon"><Phone size={17} /></button>
          </div>
        </div>
      </div>

      <div className="sticky-bottom">
        {canFavorite && (
          <button className="icon-btn" onClick={() => toggleFavorite(kost.id)} aria-label="Simpan favorit">
            <Heart size={19} color={liked ? '#E5484D' : 'currentColor'} fill={liked ? '#E5484D' : 'none'} />
          </button>
        )}
        {canChat && <button className="btn btn-outline" onClick={() => navigate('chat', { id: kost.id })}><MessageCircle size={17} /> Chat</button>}
        {canBook && <button className="btn" onClick={() => setBookingOpen(true)}><CalendarDays size={17} /> Pesan Kost</button>}
      </div>

      <Modal open={bookingOpen} onClose={() => setBookingOpen(false)} title="Pesan kost" subtitle={kost.name}>
        <label className="field"><span>Tanggal masuk</span><input className="input" type="date" min={todayISO()} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} /></label>
        <label className="field"><span>Durasi sewa</span>
          <select className="select" value={duration} onChange={(e) => setDuration(Number(e.target.value))}>
            {DURATIONS.map((d) => <option key={d} value={d}>{d} bulan</option>)}
          </select>
        </label>
        <div className="field"><span>Metode pembayaran</span>
          {PAYMENTS.map((p) => (
            <button key={p} className="list-row" onClick={() => setPayment(p)}>
              <span className="ri"><CreditCard size={17} /></span>
              <span className="rt"><strong>{p}</strong></span>
              {payment === p && <Check size={17} color="var(--primary)" />}
            </button>
          ))}
        </div>
        <div className="card pad" style={{ background: 'var(--primary-soft)', border: 'none', marginBottom: 14 }}>
          <div className="row" style={{ justifyContent: 'space-between' }}><span className="small muted">Sewa {duration} bulan</span><strong className="small">{rupiah(kost.price * duration)}</strong></div>
          <div className="row" style={{ justifyContent: 'space-between', marginTop: 6 }}><span className="small muted">Biaya admin</span><strong className="small">{rupiah(25000)}</strong></div>
          <div className="divider" />
          <div className="row" style={{ justifyContent: 'space-between' }}><strong>Total</strong><strong style={{ color: 'var(--primary)', fontSize: 17 }}>{rupiah(kost.price * duration + 25000)}</strong></div>
        </div>
        <button className="btn btn-lg btn-block" onClick={confirmBooking}>Konfirmasi Pemesanan</button>
        <p className="center tiny muted" style={{ marginTop: 10 }}>Pemesanan akan menunggu konfirmasi dari pemilik kost.</p>
      </Modal>

      <Modal open={rulesOpen} onClose={() => setRulesOpen(false)} title="Peraturan kost" subtitle={kost.name}>
        <div className="rule-list">
          {kost.rules.map((r) => <div className="rule" key={r}><X size={15} /> {r}</div>)}
        </div>
        <button className="btn btn-block btn-soft" style={{ marginTop: 18 }} onClick={() => setRulesOpen(false)}>Mengerti</button>
      </Modal>
    </div>
  )
}
