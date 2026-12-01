import React, { useState } from 'react'
import { CalendarDays, CheckCircle2, ChevronRight, CreditCard, MessageCircle, XCircle } from 'lucide-react'
import { useApp } from '../store'
import { rupiah, formatDate } from '../utils'
import { EmptyState, Modal, SafeImage } from '../components/UI'

const statusClass = (s) => s === 'Disetujui' ? 'approved' : s === 'Dibatalkan' ? 'canceled' : s === 'Selesai' ? 'done' : ''

export default function Bookings() {
  const { bookings, cancelBooking, navigate, switchTab, showToast } = useApp()
  const [selected, setSelected] = useState(null)

  return (
    <div className="page">
      <div style={{ marginBottom: 18 }}>
        <div className="tiny muted kicker">KOSTKAMPUS / PEMESANAN</div>
        <h1 style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-.5px', marginTop: 3 }}>Pemesanan saya</h1>
        <p className="small muted" style={{ marginTop: 4 }}>Pantau status sewa dan riwayat pemesananmu</p>
      </div>

      {bookings.length === 0 ? (
        <EmptyState icon={<CalendarDays size={34} />} title="Belum ada pemesanan" description="Temukan kost yang cocok lalu pesan langsung dari aplikasi. Status pemesananmu akan muncul di sini." action="Cari kost" onAction={() => switchTab('explore')} />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {bookings.map((b) => (
            <div className="card pad" key={b.id}>
              <div className="row" style={{ alignItems: 'flex-start' }}>
                <SafeImage src={b.kostImage} alt={b.kostName} style={{ width: 66, height: 66, borderRadius: 13, objectFit: 'cover', flexShrink: 0 }} />
                <div className="grow" style={{ minWidth: 0 }}>
                  <div className="row" style={{ justifyContent: 'space-between', gap: 8 }}>
                    <strong style={{ fontSize: 13.5 }}>{b.kostName}</strong>
                    <span className={`status-pill ${statusClass(b.status)}`}>{b.status}</span>
                  </div>
                  <p className="tiny muted" style={{ marginTop: 4 }}>{b.area}</p>
                  <p className="small bold" style={{ color: 'var(--primary)', marginTop: 6 }}>{rupiah(b.price)} <span className="tiny muted" style={{ fontWeight: 500 }}>/bulan</span></p>
                </div>
              </div>
              <div className="divider" />
              <div className="row wrap small muted" style={{ gap: 14 }}>
                <span className="row tiny"><CalendarDays size={13} /> Masuk {formatDate(b.checkIn)}</span>
                <span className="row tiny"><CreditCard size={13} /> {b.duration} bulan · {b.payment}</span>
              </div>
              <div className="row" style={{ gap: 8, marginTop: 12 }}>
                <button className="btn btn-soft btn-sm" onClick={() => setSelected(b)}>Detail <ChevronRight size={14} /></button>
                <button className="btn btn-outline btn-sm" onClick={() => navigate('chat', { id: b.kostId })}><MessageCircle size={14} /> Chat pemilik</button>
                {b.status === 'Menunggu Konfirmasi' && (
                  <button className="btn btn-danger btn-sm" onClick={() => cancelBooking(b.id)}>Batalkan</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Detail pemesanan" subtitle={selected?.id}>
        {selected && <>
          <div className="row"><SafeImage src={selected.kostImage} alt={selected.kostName} style={{ width: 62, height: 62, borderRadius: 12, objectFit: 'cover' }} />
            <div><strong className="small">{selected.kostName}</strong><p className="tiny muted">{selected.area}</p></div>
          </div>
          <div className="divider" />
          {[
            ['Status', selected.status], ['Kode pemesanan', selected.id],
            ['Tanggal masuk', formatDate(selected.checkIn)], ['Durasi', `${selected.duration} bulan`],
            ['Pembayaran', selected.payment], ['Dibuat', selected.createdAt],
            ['Total sewa', rupiah(selected.price * selected.duration + 25000)],
          ].map(([k, v]) => (
            <div className="row small" key={k} style={{ justifyContent: 'space-between', padding: '6px 0' }}>
              <span className="muted">{k}</span><strong style={{ textAlign: 'right' }}>{v}</strong>
            </div>
          ))}
          <div className="card pad" style={{ background: 'var(--primary-soft)', border: 'none', marginTop: 14 }}>
            <div className="row"><CheckCircle2 size={18} color="var(--primary)" /><span className="small">Simpan kode pemesanan ini sebagai bukti saat survei atau check-in.</span></div>
          </div>
          <button className="btn btn-block btn-soft" style={{ marginTop: 14 }} onClick={() => { setSelected(null); showToast('Kode pemesanan disalin') }}>Salin kode pemesanan</button>
        </>}
      </Modal>
    </div>
  )
}
