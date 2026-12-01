import React, { useState } from 'react'
import {
  BadgeCheck, Building2, CalendarDays, Check, CheckCircle2, ClipboardList,
  ShieldCheck, TrendingUp, Users, Wallet, X, XCircle,
} from 'lucide-react'
import { useApp } from '../store'
import { KOSTS, MOCK_USERS, VERIFICATION_QUEUE } from '../data'
import { rupiah, formatDate } from '../utils'
import { EmptyState, Modal, SafeImage } from '../components/UI'

const statusClass = (s) => s === 'Disetujui' ? 'approved' : s === 'Dibatalkan' ? 'canceled' : s === 'Selesai' ? 'done' : ''

export default function AdminDashboard() {
  const { user, bookings, listings, updateBookingStatus, navigate, showToast } = useApp()
  const [queue, setQueue] = useState(VERIFICATION_QUEUE)
  const [detail, setDetail] = useState(null)

  const revenue = bookings.filter((b) => b.status !== 'Dibatalkan').reduce((sum, b) => sum + b.price + 25000, 0)
  const stats = [
    { label: 'Total kost', value: KOSTS.length + listings.length, icon: Building2 },
    { label: 'Pengguna', value: MOCK_USERS.length + 1242, icon: Users },
    { label: 'Pemesanan', value: bookings.length, icon: CalendarDays },
    { label: 'Pendapatan', value: rupiah(revenue), icon: Wallet },
  ]

  const resolve = (id, approved) => {
    setQueue((q) => q.filter((x) => x.id !== id))
    showToast(approved ? 'Kost disetujui & ditampilkan' : 'Pengajuan ditolak')
  }

  return (
    <div className="page">
      <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
        <div>
          <div className="row"><span className="badge"><ShieldCheck size={12} /> ADMIN</span></div>
          <h1 className="section-title" style={{ fontSize: 21, marginTop: 8 }}>Dashboard platform</h1>
          <p className="small muted" style={{ marginTop: 4 }}>Selamat datang kembali, {user?.name || 'Admin'}. Kelola seluruh aktivitas KOSKAMPUS.</p>
        </div>
        <span className="chip soft"><ClipboardList size={14} /> {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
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
        <div className="card pad">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 12 }}>
            <div><h2 className="section-title" style={{ fontSize: 15 }}>Pemesanan terbaru</h2><p className="tiny muted">Tinjau dan konfirmasi transaksi</p></div>
            <span className="badge orange">{bookings.filter((b) => b.status === 'Menunggu Konfirmasi').length} menunggu</span>
          </div>
          {bookings.length === 0 ? (
            <EmptyState icon={<CalendarDays size={30} />} title="Belum ada pemesanan" description="Pemesanan dari pencari kos akan muncul di sini." />
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="dash-table">
                <thead><tr><th>Kost</th><th>Penyewa</th><th>Tanggal</th><th>Status</th><th>Aksi</th></tr></thead>
                <tbody>
                  {bookings.slice(0, 6).map((b) => (
                    <tr key={b.id}>
                      <td><div className="row"><SafeImage src={b.kostImage} alt={b.kostName} style={{ width: 34, height: 34, objectFit: 'cover' }} /><span className="bold">{b.kostName}</span></div></td>
                      <td className="muted">{user?.name || 'Pengguna'}</td>
                      <td className="muted">{formatDate(b.checkIn)}</td>
                      <td><span className={`status-pill ${statusClass(b.status)}`}>{b.status}</span></td>
                      <td>
                        {b.status === 'Menunggu Konfirmasi' ? (
                          <div className="row" style={{ gap: 5 }}>
                            <button className="btn btn-soft btn-sm" onClick={() => updateBookingStatus(b.id, 'Disetujui')}><Check size={13} /> Setujui</button>
                            <button className="btn btn-danger btn-sm" onClick={() => updateBookingStatus(b.id, 'Dibatalkan')}><X size={13} /></button>
                          </div>
                        ) : <button className="link" onClick={() => setDetail(b)}>Detail</button>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div className="section">
        <div className="card pad">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 12 }}>
            <div><h2 className="section-title" style={{ fontSize: 15 }}>Verifikasi kost baru</h2><p className="tiny muted">Periksa pengajuan sebelum ditampilkan</p></div>
            <span className="badge orange">{queue.length} pengajuan</span>
          </div>
          {queue.length === 0 ? (
            <div className="row" style={{ color: 'var(--primary)', padding: 16 }}><CheckCircle2 size={18} /> Semua pengajuan sudah tertangani.</div>
          ) : queue.map((v) => (
            <div className="list-row" key={v.id}>
              <span className="ri"><Building2 size={17} /></span>
              <span className="rt"><strong>{v.name}</strong><small>{v.owner} · {v.city} · {rupiah(v.price)}/bulan · {v.submitted}</small></span>
              <div className="row" style={{ gap: 5 }}>
                <button className="btn btn-soft btn-sm" onClick={() => resolve(v.id, true)}><Check size={13} /> Setujui</button>
                <button className="btn btn-danger btn-sm" onClick={() => resolve(v.id, false)}><X size={13} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="section grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div className="card pad">
          <h2 className="section-title" style={{ fontSize: 15 }}>Pengguna terdaftar</h2>
          <div style={{ overflowX: 'auto', marginTop: 10 }}>
            <table className="dash-table">
              <thead><tr><th>Nama</th><th>Peran</th><th>Status</th></tr></thead>
              <tbody>
                {MOCK_USERS.map((u) => <tr key={u.id}><td><strong>{u.name}</strong><br /><span className="tiny muted">{u.email}</span></td><td><span className="badge gray">{u.role}</span></td><td><span className="status-pill approved">{u.status}</span></td></tr>)}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card pad">
          <h2 className="section-title" style={{ fontSize: 15 }}>Kinerja platform</h2>
          <p className="tiny muted" style={{ marginTop: 4 }}>Aktivitas 6 bulan terakhir</p>
          {[
            ['Pencarian kost', 82], ['Pemesanan', 64], ['Pesan chat', 71], ['Kost terverifikasi', 93],
          ].map(([label, value]) => (
            <div key={label} style={{ marginTop: 14 }}>
              <div className="row small" style={{ justifyContent: 'space-between' }}><span className="muted">{label}</span><strong>{value}%</strong></div>
              <div className="bar-track" style={{ marginTop: 6 }}><div className="bar-fill" style={{ width: `${value}%` }} /></div>
            </div>
          ))}
          <div className="row" style={{ marginTop: 18, color: 'var(--primary)' }}><TrendingUp size={18} /><span className="small bold">Pertumbuhan 18% dari bulan lalu</span></div>
        </div>
      </div>

      <div className="section">
        <button className="btn btn-outline btn-block" onClick={() => navigate('explore')}><BadgeCheck size={16} /> Lihat katalog kost platform</button>
      </div>

      <Modal open={!!detail} onClose={() => setDetail(null)} title="Detail pemesanan" subtitle={detail?.id}>
        {detail && <>
          <div className="row"><SafeImage src={detail.kostImage} alt={detail.kostName} style={{ width: 58, height: 58, objectFit: 'cover' }} /><div><strong className="small">{detail.kostName}</strong><p className="tiny muted">{detail.area}</p></div></div>
          <div className="divider" />
          {[['Status', detail.status], ['Tanggal masuk', formatDate(detail.checkIn)], ['Durasi', `${detail.duration} bulan`], ['Pembayaran', detail.payment], ['Total', rupiah(detail.price * detail.duration + 25000)]].map(([k, v]) => (
            <div className="row small" key={k} style={{ justifyContent: 'space-between', padding: '5px 0' }}><span className="muted">{k}</span><strong>{v}</strong></div>
          ))}
          <button className="btn btn-block btn-soft" style={{ marginTop: 16 }} onClick={() => setDetail(null)}>Tutup</button>
        </>}
      </Modal>
    </div>
  )
}
