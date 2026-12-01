import React from 'react'
import { Bell, CalendarCheck, Gift, House, Sparkles } from 'lucide-react'
import { useApp } from '../store'
import { EmptyState } from '../components/UI'

const iconFor = (type) => type === 'promo' ? <Gift size={18} /> : type === 'booking' ? <CalendarCheck size={18} /> : <House size={18} />

export default function Notifications() {
  const { notifications, markRead, markAllRead, navigate, switchTab } = useApp()
  const unread = notifications.filter((n) => !n.read).length

  const open = (n) => {
    markRead(n.id)
    if (n.type === 'kost') navigate('detail', { id: 'k1' })
    else if (n.type === 'booking') navigate('bookings')
    else navigate('explore', { promo: true })
  }

  return (
    <div className="page">
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: 18 }}>
        <div>
          <div className="tiny muted kicker">KOSTKAMPUS / NOTIFIKASI</div>
          <h1 style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-.5px', marginTop: 3 }}>Notifikasi</h1>
          <p className="small muted" style={{ marginTop: 4 }}>{unread > 0 ? `${unread} pesan belum dibaca` : 'Semua pesan sudah dibaca'}</p>
        </div>
        {unread > 0 && <button className="btn btn-soft btn-sm" onClick={markAllRead}>Tandai dibaca</button>}
      </div>

      {notifications.length === 0 ? (
        <EmptyState icon={<Bell size={34} />} title="Belum ada notifikasi" description="Penawaran dan pembaruan pemesanan akan muncul di sini." action="Jelajahi kost" onAction={() => switchTab('explore')} />
      ) : (
        <div className="card">
          {notifications.map((n) => (
            <button key={n.id} className="list-row" onClick={() => open(n)} style={{ background: n.read ? 'transparent' : 'var(--primary-soft)' }}>
              <span className="ri">{iconFor(n.type)}</span>
              <span className="rt">
                <strong>{n.title}</strong>
                <small style={{ lineHeight: 1.5, color: 'var(--muted)', marginTop: 4 }}>{n.body}</small>
                <small className="tiny" style={{ marginTop: 5 }}>{n.time}</small>
              </span>
              {!n.read && <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)', flexShrink: 0 }} />}
            </button>
          ))}
        </div>
      )}

      <div className="card pad" style={{ marginTop: 16, background: 'var(--primary-soft)', border: 'none' }}>
        <div className="row"><Sparkles size={18} color="var(--primary)" /><span className="small">Aktifkan notifikasi di menu <strong>Profil → Pengaturan</strong> agar tidak ketinggalan promo.</span></div>
      </div>
    </div>
  )
}
