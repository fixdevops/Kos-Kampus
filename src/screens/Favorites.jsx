import React from 'react'
import { Heart, Sparkles } from 'lucide-react'
import { useApp } from '../store'
import { KOSTS } from '../data'
import KostCard from '../components/KostCard'
import { EmptyState } from '../components/UI'

export default function Favorites() {
  const { favorites, switchTab } = useApp()
  const list = KOSTS.filter((k) => favorites.includes(k.id))

  return (
    <div className="page">
      <div style={{ marginBottom: 18 }}>
        <div className="tiny muted kicker">KOSTKAMPUS / FAVORIT</div>
        <h1 style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-.5px', marginTop: 3 }}>Kost favoritmu</h1>
        <p className="small muted" style={{ marginTop: 4 }}>{list.length} kost tersimpan untuk dibandingkan</p>
      </div>
      {list.length === 0 ? (
        <EmptyState
          icon={<Heart size={34} />}
          title="Belum ada kost favorit"
          description="Tekan ikon hati pada kost yang kamu suka, lalu semua pilihanmu akan terkumpul di sini."
          action="Jelajahi kost"
          onAction={() => switchTab('explore')}
        />
      ) : (
        <>
          <div className="card pad" style={{ background: 'var(--primary-soft)', border: 'none' }}>
            <div className="row"><Sparkles size={17} /><strong className="small">Tips:</strong><span className="small muted">Bandingkan harga dan fasilitas sebelum memesan.</span></div>
          </div>
          <div className="kost-grid" style={{ marginTop: 16 }}>{list.map((k) => <KostCard key={k.id} kost={k} />)}</div>
        </>
      )}
    </div>
  )
}
