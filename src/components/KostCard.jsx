import React from 'react'
import clsx from 'clsx'
import { Camera, Heart, MapPin } from 'lucide-react'
import { useApp } from '../store'
import { rupiah } from '../utils'
import { SafeImage, Rating } from './UI'

export default function KostCard({ kost, horizontal = false }) {
  const { navigate, favorites, toggleFavorite } = useApp()
  const liked = favorites.includes(kost.id)

  return (
    <article className="kost-card" onClick={() => navigate('detail', { id: kost.id })}>
      <div className="kost-photo">
        <SafeImage src={kost.images[0]} alt={kost.name} />
        <div className="photo-badges">
          {kost.badges.slice(0, 2).map((b) => <span key={b} className={`badge ${b === 'Promo' ? 'orange' : ''}`}>{b}</span>)}
        </div>
        <button
          className={clsx('fav-btn', liked && 'on')}
          aria-label={liked ? 'Hapus dari favorit' : 'Simpan ke favorit'}
          onClick={(e) => { e.stopPropagation(); toggleFavorite(kost.id) }}
        >
          <Heart size={17} fill={liked ? 'currentColor' : 'none'} />
        </button>
        <span className="photo-count"><Camera size={11} /> {kost.images.length}</span>
      </div>
      <div className="kost-body">
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <h3 className="kost-title">{kost.name}</h3>
          <Rating value={kost.rating} size={12} />
        </div>
        <div className="kost-loc"><MapPin size={13} /> <span>{kost.area}</span></div>
        <div className="kost-fac">
          {kost.facilities.slice(0, horizontal ? 3 : 4).map((f) => <span className="mini-fac" key={f}>{f}</span>)}
        </div>
        <div className="kost-bottom">
          <div>
            <div className="price">{rupiah(kost.price)} <small>/bulan</small></div>
            <div className="tiny muted" style={{ marginTop: 3 }}>{kost.distance}</div>
          </div>
          <span className={`avail ${kost.available === 0 ? 'full' : ''}`}>
            {kost.available > 0 ? `${kost.available} kamar` : 'Penuh'}
          </span>
        </div>
      </div>
    </article>
  )
}
