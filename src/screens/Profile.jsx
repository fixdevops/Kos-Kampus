import React, { useState } from 'react'
import {
  Bell, Building2, Check, ChevronRight, CircleHelp, Heart, Info, Lock, LogOut, Mail, MapPin,
  MessageCircle, Moon, Pencil, Phone, School, Search, Share2, ShieldCheck, Sun, User,
} from 'lucide-react'
import { useApp } from '../store'
import { CAMPUSES, ROLES } from '../data'
import { Field, Modal, Toggle } from '../components/UI'
import { shareApp } from '../utils'

const ROLE_ICONS = { search: Search, building: Building2, shield: ShieldCheck }

export default function Profile() {
  const {
    user, navigate, logout, updateProfile, setRole, favorites, bookings, chats,
    darkMode, setDarkMode, notifEnabled, setNotifEnabled, showToast,
  } = useApp()
  const [editOpen, setEditOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const [roleOpen, setRoleOpen] = useState(false)
  const currentRole = user?.role || 'pencari'
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', campus: user?.campus || '' })

  const openEdit = () => { setForm({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', campus: user?.campus || '' }); setEditOpen(true) }
  const save = () => {
    if (form.name.trim().length < 3) return showToast('Nama minimal 3 karakter', 'error')
    updateProfile(form)
    setEditOpen(false)
  }
  const chatCount = Object.values(chats).filter((m) => m.length > 0).length

  return (
    <div className="page">
      <div style={{ marginBottom: 16 }}>
        <div className="tiny muted kicker">KOSTKAMPUS / PROFIL</div>
        <h1 style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-.5px', marginTop: 3 }}>Profil & pengaturan</h1>
      </div>

      {user ? (
        <div className="profile-hero">
          <span className="avatar">{user.initials || user.name.slice(0, 2).toUpperCase()}</span>
          <div className="grow">
            <h2>{user.name}</h2>
            <p className="row"><Mail size={11} /> {user.email}</p>
            <p className="row"><School size={11} /> {user.campus || 'Kampus belum diisi'}</p>
          </div>
          <button className="round-btn" onClick={openEdit} aria-label="Edit profil"><Pencil size={16} /></button>
        </div>
      ) : (
        <div className="card pad">
          <div className="row"><span className="avatar"><User size={18} /></span><div className="grow"><strong className="small">Bergabung dengan KOSKAMPUS</strong><p className="tiny muted">Masuk untuk menyimpan favorit & pemesanan</p></div></div>
          <button className="btn btn-block" style={{ marginTop: 14 }} onClick={() => navigate('auth')}>Masuk / Daftar</button>
        </div>
      )}

      {currentRole === 'pencari' && (
        <div className="stat-grid" style={{ marginTop: 14 }}>
          <div className="stat"><strong>{favorites.length}</strong><small>Favorit</small></div>
          <div className="stat"><strong>{bookings.length}</strong><small>Pemesanan</small></div>
          <div className="stat"><strong>{chatCount}</strong><small>Pesan</small></div>
        </div>
      )}

      <div className="section">
        <h2 className="section-title" style={{ fontSize: 15, marginBottom: 10 }}>Peran & akses</h2>
        <button className="card pad" style={{ width: '100%', textAlign: 'left' }} onClick={() => setRoleOpen(true)}>
          <div className="row">
            <span className="ri" style={{ width: 42, height: 42 }}>{(() => { const Icon = ROLE_ICONS[ROLES.find((r) => r.id === currentRole)?.icon] || Search; return <Icon size={19} /> })()}</span>
            <div className="grow"><strong className="small">{ROLES.find((r) => r.id === currentRole)?.label}</strong><p className="tiny muted">Ketuk untuk beralih peran</p></div>
            <ChevronRight size={17} color="var(--muted)" />
          </div>
        </button>
      </div>

      <div className="section">
        <h2 className="section-title" style={{ fontSize: 15, marginBottom: 10 }}>Akun</h2>
        <div className="card" style={{ padding: '2px 14px' }}>
          <button className="list-row" onClick={openEdit}><span className="ri"><User size={17} /></span><span className="rt"><strong>Edit profil</strong><small>Ubah nama, email, dan kampus</small></span><ChevronRight size={16} color="var(--muted)" /></button>
          <button className="list-row" onClick={() => showToast('Kata sandi diubah (mode demo)')}><span className="ri"><Lock size={17} /></span><span className="rt"><strong>Keamanan akun</strong><small>Kata sandi & verifikasi</small></span><ChevronRight size={16} color="var(--muted)" /></button>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title" style={{ fontSize: 15, marginBottom: 10 }}>Preferensi</h2>
        <div className="card" style={{ padding: '2px 14px' }}>
          <div className="list-row"><span className="ri">{darkMode ? <Moon size={17} /> : <Sun size={17} />}</span><span className="rt"><strong>Mode gelap</strong><small>Tampilan lebih nyaman di malam hari</small></span><Toggle checked={darkMode} onChange={setDarkMode} /></div>
          <div className="list-row"><span className="ri"><Bell size={17} /></span><span className="rt"><strong>Notifikasi</strong><small>Promo & status pemesanan</small></span><Toggle checked={notifEnabled} onChange={setNotifEnabled} /></div>
          <button className="list-row" onClick={() => showToast('Bahasa: Indonesia')}><span className="ri"><MapPin size={17} /></span><span className="rt"><strong>Lokasi & bahasa</strong><small>Indonesia · Bahasa Indonesia</small></span><ChevronRight size={16} color="var(--muted)" /></button>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title" style={{ fontSize: 15, marginBottom: 10 }}>Lainnya</h2>
        <div className="card" style={{ padding: '2px 14px' }}>
          <button className="list-row" onClick={() => setHelpOpen(true)}><span className="ri"><CircleHelp size={17} /></span><span className="rt"><strong>Pusat bantuan</strong><small>FAQ & cara menggunakan aplikasi</small></span><ChevronRight size={16} color="var(--muted)" /></button>
          <button className="list-row" onClick={() => setAboutOpen(true)}><span className="ri"><Info size={17} /></span><span className="rt"><strong>Tentang KOSKAMPUS</strong><small>Versi 1.0.0</small></span><ChevronRight size={16} color="var(--muted)" /></button>
          <button className="list-row" onClick={() => shareApp('KOSKAMPUS', 'Cari kost dekat kampus jadi lebih mudah!')}><span className="ri"><Share2 size={17} /></span><span className="rt"><strong>Bagikan aplikasi</strong><small>Ajak teman sekampus</small></span><ChevronRight size={16} color="var(--muted)" /></button>
          {user && <button className="list-row" onClick={logout}><span className="ri" style={{ background: '#FEECEC', color: 'var(--danger)' }}><LogOut size={17} /></span><span className="rt"><strong style={{ color: 'var(--danger)' }}>Keluar akun</strong><small>Kembali ke layar masuk</small></span></button>}
        </div>
      </div>

      <p className="center tiny muted" style={{ marginTop: 24 }}>KOSKAMPUS v1.0.0 · Khusus wilayah Bojonegoro</p>

      <Modal open={roleOpen} onClose={() => setRoleOpen(false)} title="Pilih peran" subtitle="Tampilan dan fitur akan menyesuaikan peranmu">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {ROLES.filter((r) => r.id !== 'admin' || currentRole === 'admin').map((r) => {
            const Icon = ROLE_ICONS[r.icon]
            const active = r.id === currentRole
            return (
              <button key={r.id} className={`role-chip ${active ? 'on' : ''}`} style={{ width: '100%', justifyContent: 'flex-start', padding: 13 }} onClick={() => { setRole(r.id); setRoleOpen(false) }}>
                <span className="ri"><Icon size={17} /></span>
                <span style={{ textAlign: 'left', flex: 1 }}>
                  <strong className="small" style={{ display: 'block' }}>{r.label}</strong>
                  <small className="tiny muted">{r.desc}</small>
                </span>
                {active && <Check size={16} />}
              </button>
            )
          })}
        </div>
      </Modal>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit profil" subtitle="Perbarui data dirimu">
        <Field label="Nama lengkap"><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
        <Field label="Email"><input className="input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
        <Field label="Nomor telepon"><div className="input-wrap"><Phone size={16} /><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div></Field>
        <Field label="Kampus"><div className="input-wrap"><School size={16} />
          <select className="input" value={form.campus} onChange={(e) => setForm({ ...form, campus: e.target.value })} style={{ paddingLeft: 34 }}>
            <option value="">Pilih kampus</option>
            {CAMPUSES.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
        </div></Field>
        <button className="btn btn-block btn-lg" onClick={save}>Simpan Perubahan</button>
      </Modal>

      <Modal open={aboutOpen} onClose={() => setAboutOpen(false)} title="Tentang KOSKAMPUS" subtitle="Versi 1.0.0">
        <p className="small muted" style={{ lineHeight: 1.7 }}>KOSKAMPUS membantu mahasiswa menemukan hunian yang nyaman, aman, dan dekat kampus. Cari kost, bandingkan fasilitas, chat pemilik, dan pesan kamar langsung dari satu aplikasi.</p>
        <div className="row" style={{ gap: 8, marginTop: 14 }}><span className="badge"><ShieldCheck size={12} /> Terverifikasi</span><span className="badge orange"><Heart size={12} /> Dibuat untuk mahasiswa</span><span className="badge gray"><MessageCircle size={12} /> Chat langsung</span></div>
        <button className="btn btn-block btn-soft" style={{ marginTop: 18 }} onClick={() => setAboutOpen(false)}>Tutup</button>
      </Modal>

      <Modal open={helpOpen} onClose={() => setHelpOpen(false)} title="Pusat bantuan" subtitle="Pertanyaan yang sering diajukan">
        {[
          ['Bagaimana cara memesan kost?', 'Buka detail kost, pilih tanggal masuk dan durasi sewa, lalu tekan Konfirmasi Pemesanan.'],
          ['Apakah aplikasi berbayar?', 'Tidak. KOSKAMPUS gratis digunakan untuk mencari dan memesan kost.'],
          ['Bagaimana cara menghubungi pemilik?', 'Tekan tombol Chat pada halaman detail kost untuk mengirim pesan.'],
          ['Di mana data saya disimpan?', 'Data demo disimpan lokal di perangkat Anda, tidak dikirim ke server.'],
        ].map(([q, a]) => <div key={q} style={{ marginBottom: 14 }}><strong className="small">{q}</strong><p className="small muted" style={{ marginTop: 4, lineHeight: 1.6 }}>{a}</p></div>)}
        <button className="btn btn-block btn-soft" onClick={() => setHelpOpen(false)}>Mengerti</button>
      </Modal>
    </div>
  )
}
