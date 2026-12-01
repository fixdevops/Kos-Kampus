import React, { useEffect, useMemo, useState } from 'react'
import { Capacitor } from '@capacitor/core'
import { Crosshair, Navigation, RefreshCw } from 'lucide-react'
import { useApp } from '../store'
import { getCampus } from '../data'
import { openExternal } from '../utils'

const CITY_CENTER = { lat: -7.1520, lng: 111.9000 }

async function getMyPosition() {
  if (Capacitor.isNativePlatform()) {
    const { Geolocation } = await import('@capacitor/geolocation')
    const position = await Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 12000 })
    return { lat: position.coords.latitude, lng: position.coords.longitude }
  }
  if (!navigator.geolocation) throw new Error('Geolocation unavailable')
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude }),
      reject,
      { enableHighAccuracy: true, timeout: 12000 },
    )
  })
}

export default function KostMap({ kost }) {
  const { user } = useApp()
  const destination = useMemo(() => ({ lat: kost.coords.lat, lng: kost.coords.lng }), [kost.coords.lat, kost.coords.lng])
  const myCampus = useMemo(() => getCampus(user?.campus), [user?.campus])
  const campusOrigin = useMemo(() => myCampus?.coords || CITY_CENTER, [myCampus])
  const [origin, setOrigin] = useState(campusOrigin)
  const [deviceLocated, setDeviceLocated] = useState(false)
  const [loading, setLoading] = useState(true)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    let active = true
    setLoading(true)
    setOrigin(campusOrigin)
    setDeviceLocated(false)
    getMyPosition()
      .then((position) => { if (active) { setOrigin(position); setDeviceLocated(true) } })
      .catch(() => { if (active) { setOrigin(campusOrigin); setDeviceLocated(false) } })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [kost.id, refreshKey, campusOrigin])

  const embedUrl = `https://maps.google.com/maps?saddr=${origin.lat},${origin.lng}&daddr=${destination.lat},${destination.lng}&output=embed`
  const fullUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${destination.lat},${destination.lng}&travelmode=driving`

  return (
    <div className="kost-map-block">
      <div className="kost-map-wrap">
        <iframe
          key={embedUrl}
          className="kost-map-frame"
          title="Peta rute Google Maps"
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        {loading && <span className="map-loading">Mencari lokasi...</span>}
      </div>

      <div className="row" style={{ marginTop: 10, gap: 8 }}>
        <div className="grow" style={{ minWidth: 0 }}>
          <strong className="small">Rute ke {kost.name}</strong>
          <p className="tiny muted">
            {deviceLocated
              ? 'Dari lokasi kamu saat ini'
              : myCampus
                ? `Dari kampusmu: ${myCampus.short} · izinkan lokasi untuk rute lebih akurat`
                : 'Dari titik perkiraan di Bojonegoro · izinkan lokasi untuk rute akurat'}
          </p>
        </div>
        <button className="icon-btn" onClick={() => setRefreshKey((k) => k + 1)} aria-label="Perbarui lokasi"><RefreshCw size={16} className={loading ? 'spin' : ''} /></button>
        <button className="btn btn-sm" onClick={() => openExternal(fullUrl)}><Navigation size={14} /> Rute lengkap</button>
      </div>
      <div className="row" style={{ marginTop: 7, color: 'var(--primary)' }}>
        <Crosshair size={13} /> Google Maps tampil langsung di aplikasi
      </div>
    </div>
  )
}
