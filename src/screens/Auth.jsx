import React, { useState } from 'react'
import {
  ArrowLeft, Building2, Eye, EyeOff, Lock, Mail, Phone, School,
  Search, ShieldCheck, Sparkles, User,
} from 'lucide-react'
import { useApp } from '../store'
import { CAMPUSES, ROLES } from '../data'
import { demoGoogleProfile, googleConfig, signInWithGoogle } from '../googleAuth'
import { supabase } from '../supabase'
import { signInWithSupabaseGoogle } from '../supabaseAuth'
import { Field } from '../components/UI'

const ROLE_ICONS = { search: Search, building: Building2, shield: ShieldCheck }

function GoogleMark() {
  return (
    <svg width="17" height="17" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.3l7.8 6.1C12.3 13.9 17.6 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.9 24.6c0-1.6-.1-3.1-.4-4.6H24v9.1h12.9c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7.2-10.2 7.2-17.6z" />
      <path fill="#FBBC05" d="M10.4 28.6A14.6 14.6 0 0 1 9.7 24c0-1.6.3-3.1.7-4.6l-7.8-6.1A23.9 23.9 0 0 0 0 24c0 3.9.9 7.5 2.6 10.7l7.8-6.1z" />
      <path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7.6-5.9c-2.1 1.4-4.7 2.3-7.6 2.3-6.4 0-11.7-4.4-13.6-10.3l-7.8 6.1C6.5 42.6 14.6 48 24 48z" />
    </svg>
  )
}

export default function Auth() {
  const { login, goBack, canGoBack } = useApp()
  const [tab, setTab] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', phone: '', campus: '', password: '', role: 'pencari' })
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [googleLoading, setGoogleLoading] = useState(false)

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const googleLogin = async () => {
    setError('')
    setGoogleLoading(true)
    try {
      if (supabase) {
        await signInWithSupabaseGoogle({ role: form.role, campus: form.campus || CAMPUSES[0].name })
        return
      }
      const profile = googleConfig.configured ? await signInWithGoogle() : demoGoogleProfile()
      login({ ...profile, role: form.role, campus: form.campus || CAMPUSES[0].name })
    } catch (err) {
      setError(err?.message || 'Login Google gagal')
    } finally {
      setGoogleLoading(false)
    }
  }

  const submit = (e) => {
    e.preventDefault()
    setError('')
    if (tab === 'register' && form.name.trim().length < 3) return setError('Nama lengkap minimal 3 karakter.')
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Masukkan alamat email yang valid.')
    if (tab === 'register' && form.phone.replace(/\D/g, '').length < 9) return setError('Nomor telepon tidak valid.')
    if (form.password.length < 6) return setError('Kata sandi minimal 6 karakter.')
    login(form)
  }

  const demo = (role, name) => login({ role, name, email: `${role}@koskampus.id`, campus: CAMPUSES[0].name })

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div className="brand"><span className="brand-mark">K</span> KOS<em>KAMPUS</em></div>
          {canGoBack && <button className="icon-btn" onClick={goBack} aria-label="Kembali"><ArrowLeft size={18} /></button>}
        </div>
        <h1 style={{ fontSize: 23, fontWeight: 800, letterSpacing: '-.7px', marginTop: 24 }}>
          {tab === 'login' ? 'Selamat datang kembali' : 'Buat akun KOSKAMPUS'}
        </h1>
        <p className="muted small" style={{ marginTop: 6 }}>
          {tab === 'login' ? 'Masuk untuk menyimpan kost favorit dan pemesananmu.' : 'Gratis, cepat, dan hanya butuh beberapa menit.'}
        </p>

        <div className="field" style={{ marginTop: 20 }}>
          <span>Masuk sebagai</span>
          <div className="row" style={{ gap: 7 }}>
            {ROLES.map((r) => {
              const Icon = ROLE_ICONS[r.icon]
              return (
                <button key={r.id} type="button" className={`role-chip ${form.role === r.id ? 'on' : ''}`} style={{ flex: 1, justifyContent: 'center' }} onClick={() => setForm((f) => ({ ...f, role: r.id }))}>
                  <Icon size={15} /> {r.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="auth-tabs">
          <button className={tab === 'login' ? 'active' : ''} onClick={() => { setTab('login'); setError('') }}>Masuk</button>
          <button className={tab === 'register' ? 'active' : ''} onClick={() => { setTab('register'); setError('') }}>Daftar</button>
        </div>

        <button className="google-btn" onClick={googleLogin} disabled={googleLoading}>
          <GoogleMark /> {googleLoading ? 'Menghubungkan ke Google...' : 'Lanjutkan dengan Google'}
        </button>
        {!supabase && !googleConfig.configured && (
          <p className="center tiny muted" style={{ marginTop: 7 }}>
            Mode demo Google aktif — isi Client ID di .env untuk login Google asli
          </p>
        )}

        <div className="divider" />
        <form onSubmit={submit}>
          {tab === 'register' && <>
            <Field label="Nama lengkap">
              <div className="input-wrap"><User size={16} /><input className="input" placeholder="Nama kamu" value={form.name} onChange={set('name')} /></div>
            </Field>
            <Field label="Nomor telepon">
              <div className="input-wrap"><Phone size={16} /><input className="input" placeholder="08xx-xxxx-xxxx" value={form.phone} onChange={set('phone')} inputMode="tel" /></div>
            </Field>
            <Field label="Kampus / universitas" hint="Opsional — membantu kami merekomendasikan kost terdekat">
              <div className="input-wrap"><School size={16} />
                <select className="input" value={form.campus} onChange={set('campus')} style={{ paddingLeft: 34 }}>
                  <option value="">Pilih kampus (opsional)</option>
                  {CAMPUSES.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
            </Field>
          </>}
          <Field label="Email">
            <div className="input-wrap"><Mail size={16} /><input className="input" type="email" placeholder="nama@email.com" value={form.email} onChange={set('email')} /></div>
          </Field>
          <Field label="Kata sandi">
            <div className="input-wrap" style={{ position: 'relative' }}>
              <Lock size={16} />
              <input className="input" type={showPass ? 'text' : 'password'} placeholder="Minimal 6 karakter" value={form.password} onChange={set('password')} style={{ paddingRight: 46 }} />
              <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} aria-label="Tampilkan kata sandi">
                {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </Field>
          {error && <p className="small" style={{ color: 'var(--danger)', marginBottom: 12 }}>{error}</p>}
          <button type="submit" className="btn btn-lg btn-block">{tab === 'login' ? 'Masuk' : 'Buat Akun'}</button>
        </form>

        <div className="divider" />
        <p className="center tiny muted" style={{ marginBottom: 10 }}>Coba aplikasi dengan akun demo:</p>
        <div className="row wrap" style={{ gap: 7 }}>
          <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={() => demo('pencari', 'Mahasiswa KOSKAMPUS')}><Search size={14} /> Pencari</button>
          <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={() => demo('pemilik', 'Ibu Sari')}><Building2 size={14} /> Pemilik</button>
          <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={() => demo('admin', 'Admin KOSKAMPUS')}><ShieldCheck size={14} /> Admin</button>
        </div>
        <p className="center tiny muted" style={{ marginTop: 16 }}>
          Data akun tersimpan lokal di perangkatmu (tidak dikirim ke server)
        </p>
      </div>
    </div>
  )
}
