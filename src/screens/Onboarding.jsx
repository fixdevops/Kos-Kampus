import React, { useState } from 'react'
import { ArrowRight, Check, House, MapPin, MessageCircle, Search } from 'lucide-react'
import { useApp } from '../store'

const SLIDES = [
  {
    art: <House size={132} strokeWidth={1.4} />,
    title: 'Cari kost dekat kampus',
    desc: 'Ratusan pilihan kost terverifikasi di sekitar kampusmu. Bandingkan harga dan fasilitas dalam satu aplikasi.',
    icon: <Search size={15} />,
  },
  {
    art: <MapPin size={132} strokeWidth={1.4} />,
    title: 'Lokasi pasti, tanpa drama',
    desc: 'Lihat jarak ke kampus, fasilitas sekitar, dan peta lokasi sebelum memutuskan untuk survei.',
    icon: <MapPin size={15} />,
  },
  {
    art: <MessageCircle size={132} strokeWidth={1.4} />,
    title: 'Chat & pesan langsung',
    desc: 'Hubungi pemilik kost, tanya kamar kosong, lalu pesan hanya dengan beberapa ketukan.',
    icon: <MessageCircle size={15} />,
  },
]

export default function Onboarding() {
  const { setOnboarded } = useApp()
  const [step, setStep] = useState(0)
  const slide = SLIDES[step]
  const last = step === SLIDES.length - 1

  return (
    <div className="onboard">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div className="brand"><span className="brand-mark">K</span> KOS<em>KAMPUS</em></div>
        {!last && <button className="small bold muted" onClick={() => setOnboarded(true)}>Lewati</button>}
      </div>
      <div className="onboard-art">
        <div className="onboard-circle" key={step} style={{ color: 'var(--primary)' }}>{slide.art}</div>
      </div>
      <div style={{ maxWidth: 480, margin: '0 auto', width: '100%' }}>
        <div className="row" style={{ marginBottom: 14 }}>
          <span className="badge">{slide.icon} Langkah {step + 1} dari {SLIDES.length}</span>
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-.8px', lineHeight: 1.25 }}>{slide.title}</h1>
        <p className="muted" style={{ fontSize: 13.5, lineHeight: 1.7, marginTop: 10 }}>{slide.desc}</p>
        <div className="onboard-dots">
          {SLIDES.map((_, i) => <i key={i} className={i === step ? 'active' : ''} />)}
        </div>
        <button className="btn btn-lg btn-block" onClick={() => (last ? setOnboarded(true) : setStep(step + 1))}>
          {last ? <>Mulai Sekarang <Check size={18} /></> : <>Lanjut <ArrowRight size={18} /></>}
        </button>
        <p className="center tiny muted" style={{ marginTop: 14 }}>
          Dengan melanjutkan, kamu menyetujui Syarat & Ketentuan serta Kebijakan Privasi KOSKAMPUS
        </p>
      </div>
    </div>
  )
}
