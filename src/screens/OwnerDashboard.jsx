import React, { useState } from 'react'
import {
  BedDouble, Building2, CalendarDays, Check, ClipboardList,
  Eye, MessageCircle, Plus, TrendingUp, Wallet, X,
} from 'lucide-react'
import { useApp } from '../store'
import { ALL_FACILITIES, CITIES, KOSTS, OWNER_KOST_IDS, TYPES } from '../data'
import { formatDate, rupiah } from '../utils'
import { CheckMark, EmptyState, Field, Modal, SafeImage as Img } from '../components/UI'

const statusClass = (s) => s === 'Disetujui' ? 'approved' : s === 'Dibatalkan' ? 'canceled' : s === 'Selesai' ? 'done' : ''

export default function OwnerDashboard() {
  const { user, bookings, listings, addListing, updateBookingStatus, navigate, showToast } = useApp()
  const [addOpen, setAddOpen] = useState(false)
  const [form, setForm] = useState({ name: '', type: 'Putri', city: 'Bojonegoro Kota', address: '', price: '1200000', available: '1', facilities: ['WiFi'] })
  const [detail, setDetail] = useState(null)

  const ownedKosts = [...KOSTS.filter((k) => OWNER_KOST_IDS.includes(k.id)), ...listings]
  const ownedIds = ownedKosts.map((k) => k.id)
  const incoming = bookings.filter((b) => ownedIds.includes(b.kostId))
  const rooms = ownedKosts.reduce((n, k) => n + k.available, 0)
  const revenue = incoming.filter((b) => b.status !== 'Dibatalkan').reduce((sum, b) => sum + b.price + 25000, 0)

  const stats = [
    { label: 'Kost aktif', value: ownedKosts.length, icon: Building2 },
    { label: 'Kamar kosong', value: rooms, icon: BedDouble },
    { label: 'Pemesanan', value: incoming.length, icon: CalendarDays },
    { label: 'Pendapatan', value: rupiah(revenue), icon: Wallet },
  ]

  const toggleFac = (f) => setForm((v) => ({ ...v, facilities: v.facilities.includes(f) ? v.facilities.filter((x) => x !== f) : [...v.facilities, f] }))

  const submit = (e) => {
    e.preventDefault()
    if (form.name.trim().length < 3) return showToast('Nama kost minimal 3 karakter', 'error')
    if (form.address.trim().length < 8) return showToast('Alamat terlalu singkat', 'error')
    if (Number(form.price) < 100000) return showToast('Harga minimal Rp100.000', 'error')
    addListing(form)
    setAddOpen(false)
    setForm({ name: '', type: 'Putri', city: 'Bojonegoro Kota', address: '', price: '1200000', available: '1', facilities: ['WiFi'] })
  }

  return (
    <div className="page">
      <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
        <div>
          <div className="row"><span className="badge"><Building2 size={12} /> PEMILIK KOS</span></div>
          <h1 className="section-title" style={{ fontSize: 21, marginTop: 8 }}>Dashboard pemilik</h1>
          <p className="small muted" style={{ marginTop: 4 }}>Kelola kamar, pemesanan, dan pendapatan {user?.name ? `${user.name.split(' ')[0]} ` : ''}di KOSKAMPUS.</p>
        </div>
        <button className="btn" onClick={() => setAddOpen(true)}><Plus size={16} /> Tambah Kost</button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map((s) => {
          const Icon = s.icon
          return (
            <div className="dash-card" key={s.label}>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <span className="tiny muted">{s.label}</span><Icon size={17} color="var(--primary)" />
              </div>
              <div className="num" style={{ marginTop: 10, fontSize: s.label === 'Pendapatan' ? 16 : 23 }}>{s.value}</div>
            </div>
          )
        })}
      </div>

      <div className="section">
        <div className="section-head">
          <div><h2 className="section-title" style={{ fontSize: 15 }}>Kost saya</h2><p className="section-sub">Daftar properti yang kamu kelola</p></div>
          <button className="link" onClick={() => setAddOpen(true)}>Tambah baru <Plus size={14} /></button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {ownedKosts.map((k) => (
            <div className="card pad" key={k.id}>
              <div className="row" style={{ alignItems: 'flex-start' }}>
                <Img src={k.images[0]} alt={k.name} style={{ width: 78, height: 78, objectFit: 'cover' }} />
                <div className="grow" style={{ minWidth: 0 }}>
                  <strong style={{ fontSize: 13.5 }}>{k.name}</strong>
                  <p className="tiny muted" style={{ marginTop: 3 }}>{k.area}</p>
                  <div className="row" style={{ gap: 6, marginTop: 7 }}>
                    <span className="badge">{k.type}</span>
                    <span className={`avail ${k.available === 0 ? 'full' : ''}`}>{k.available} kamar</span>
                  </div>
                </div>
              </div>
              <div className="divider" />
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <strong className="small" style={{ color: 'var(--primary)' }}>{rupiah(k.price)} <span className="tiny muted" style={{ fontWeight: 500 }}>/bulan</span></strong>
                <div className="row" style={{ gap: 6 }}>
                  <button className="btn btn-outline btn-sm" onClick={() => navigate('detail', { id: k.id })}><Eye size={14} /> Lihat</button>
                  <button className="btn btn-soft btn-sm" onClick={() => navigate('chat', { id: k.id })}><MessageCircle size={14} /> Chat</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="card pad">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
            <div><h2 className="section-title" style={{ fontSize: 15 }}>Pemesanan masuk</h2><p className="section-sub">Konfirmasi calon penghuni</p></div>
            <span className="badge orange">{incoming.filter((b) => b.status === 'Menunggu Konfirmasi').length} baru</span>
          </div>
          {incoming.length === 0 ? (
            <EmptyState icon={<ClipboardList size={30} />} title="Belum ada pemesanan" description="Pemesanan untuk kost kamu akan muncul di sini." />
          ) : incoming.map((b) => (
            <div className="list-row" key={b.id}>
              <span className="ri"><CalendarDays size={17} /></span>
              <span className="rt">
                <strong>{b.kostName}</strong>
                <small>{b.id} · Masuk {formatDate(b.checkIn)} · {b.duration} bulan · {rupiah(b.price)}/bulan</small>
              </span>
              <div style={{ textAlign: 'right' }}>
                <span className={`status-pill ${statusClass(b.status)}`}>{b.status}</span>
                {b.status === 'Menunggu Konfirmasi' && (
                  <div className="row" style={{ gap: 5, marginTop: 6, justifyContent: 'flex-end' }}>
                    <button className="btn btn-soft btn-sm" onClick={() => updateBookingStatus(b.id, 'Disetujui')}><Check size={13} /> Terima</button>
                    <button className="btn btn-danger btn-sm" onClick={() => updateBookingStatus(b.id, 'Dibatalkan')}><X size={13} /></button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="section card pad" style={{ background: 'var(--primary-soft)', border: 'none' }}>
        <div className="row"><TrendingUp size={19} color="var(--primary)" /><div><strong className="small">Tingkatkan okupansi kamar</strong><p className="small muted" style={{ marginTop: 3 }}>Tambahkan foto berkualitas dan tanggapi chat calon penghuni dengan cepat untuk meningkatkan pemesanan.</p></div></div>
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Tambah kost baru" subtitle="Isi informasi dasar properti kamu">
        <form onSubmit={submit}>
          <Field label="Nama kost"><input className="input" placeholder="Contoh: Kost Putri Anggrek" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Jenis"><select className="select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>{TYPES.filter((t) => t !== 'Semua').map((t) => <option key={t}>{t}</option>)}</select></Field>
            <Field label="Kota"><select className="select" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })}>{CITIES.filter((c) => c !== 'Semua Daerah').map((c) => <option key={c}>{c}</option>)}</select></Field>
          </div>
          <Field label="Alamat lengkap"><input className="input" placeholder="Jl. ..., nomor, kecamatan" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Harga per bulan"><input className="input" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></Field>
            <Field label="Jumlah kamar"><input className="input" type="number" min="1" value={form.available} onChange={(e) => setForm({ ...form, available: e.target.value })} /></Field>
          </div>
          <div className="field"><span>Fasilitas</span><div className="grid grid-cols-2 gap-2">
            {ALL_FACILITIES.map((f) => <button type="button" key={f} className={`fac-toggle ${form.facilities.includes(f) ? 'on' : ''}`} onClick={() => toggleFac(f)}><CheckMark checked={form.facilities.includes(f)} /> {f}</button>)}
          </div></div>
          <button type="submit" className="btn btn-lg btn-block" style={{ marginTop: 12 }}>Simpan Kost</button>
        </form>
      </Modal>
    </div>
  )
}
