import React, { useEffect, useRef, useState } from 'react'
import { ArrowLeft, MessageCircle, Send, Sparkles } from 'lucide-react'
import { useApp } from '../store'
import { KOSTS } from '../data'
import { EmptyState, SafeImage } from '../components/UI'

const QUICK = ['Kamar masih tersedia?', 'Boleh survei hari ini?', 'Berapa biaya DP-nya?']

export default function Chat() {
  const { route, navigate, goBack, chats, sendMessage, switchTab } = useApp()
  const [text, setText] = useState('')
  const endRef = useRef(null)
  const kostId = route.params?.id
  const kost = KOSTS.find((k) => k.id === kostId)
  const messages = chats[kostId] || []
  const conversations = Object.keys(chats).filter((id) => (chats[id] || []).length > 0)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages.length])

  const submit = (e) => {
    e?.preventDefault()
    if (!text.trim()) return
    sendMessage(kostId, text)
    setText('')
  }

  if (!kostId) {
    return (
      <div className="page">
        <div style={{ marginBottom: 18 }}>
          <div className="tiny muted kicker">KOSTKAMPUS / PESAN</div>
          <h1 style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-.5px', marginTop: 3 }}>Pesan</h1>
          <p className="small muted" style={{ marginTop: 4 }}>Ngobrol langsung dengan pemilik kost</p>
        </div>
        {conversations.length === 0 ? (
          <EmptyState icon={<MessageCircle size={34} />} title="Belum ada percakapan" description="Buka detail kost lalu tekan tombol Chat untuk mulai bertanya kepada pemilik." action="Cari kost" onAction={() => switchTab('explore')} />
        ) : (
          <div className="card">
            {conversations.map((id) => {
              const k = KOSTS.find((x) => x.id === id)
              if (!k) return null
              const msgs = chats[id]
              const last = msgs[msgs.length - 1]
              return (
                <button key={id} className="chat-list-item" style={{ width: '100%', textAlign: 'left' }} onClick={() => navigate('chat', { id })}>
                  <span className="avatar" style={{ background: k.owner.color, color: '#fff', width: 46, height: 46 }}>{k.owner.name.slice(0, 2).toUpperCase()}</span>
                  <span className="grow" style={{ minWidth: 0 }}>
                    <span className="row" style={{ justifyContent: 'space-between' }}><strong className="small">{k.name}</strong><span className="tiny muted">{last.time}</span></span>
                    <span className="small muted" style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginTop: 3 }}>{last.from === 'me' ? 'Kamu: ' : ''}{last.text}</span>
                  </span>
                </button>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  if (!kost) return null

  return (
    <div className="page no-bottom" style={{ paddingLeft: 0, paddingRight: 0, paddingTop: 0 }}>
      <div className="topbar" style={{ paddingInline: 16 }}>
        <button className="icon-btn" onClick={goBack} aria-label="Kembali"><ArrowLeft size={19} /></button>
        <span className="avatar" style={{ background: kost.owner.color, color: '#fff', marginLeft: 4 }}>{kost.owner.name.slice(0, 2).toUpperCase()}</span>
        <div className="grow" style={{ marginLeft: 9, minWidth: 0 }}>
          <strong className="small" style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{kost.owner.name}</strong>
          <span className="tiny muted row" style={{ gap: 4 }}><span style={{ width: 6, height: 6, borderRadius: '50%', background: '#16A34A' }} /> Online · {kost.name}</span>
        </div>
        <button className="icon-btn" onClick={() => navigate('detail', { id: kost.id })} aria-label="Lihat kost"><SafeImage src={kost.images[0]} alt={kost.name} style={{ width: 30, height: 30, borderRadius: 8, objectFit: 'cover' }} /></button>
      </div>
      <div className="chat-room">
        <div className="chat-messages">
          <div className="center tiny muted" style={{ margin: '6px 0 14px' }}>Hari ini</div>
          {messages.length === 0 && (
            <div className="card pad center" style={{ background: 'var(--primary-soft)', border: 'none' }}>
              <Sparkles size={26} color="var(--primary)" />
              <p className="small" style={{ marginTop: 8, lineHeight: 1.6 }}>Mulai percakapan dengan {kost.owner.name}. Tanyakan ketersediaan kamar atau jadwal survei.</p>
            </div>
          )}
          {messages.map((m) => (
            <div key={m.id} className={`bubble ${m.from === 'me' ? 'me' : 'other'}`}>
              {m.text}<div className="bubble-time">{m.time}</div>
            </div>
          ))}
          <div ref={endRef} />
        </div>
        <div className="chip-scroll" style={{ margin: 0, padding: '0 14px 8px' }}>
          {QUICK.map((q) => <button key={q} className="chip soft" onClick={() => sendMessage(kostId, q)}>{q}</button>)}
        </div>
        <form className="chat-input-row" onSubmit={submit}>
          <input placeholder="Tulis pesan..." value={text} onChange={(e) => setText(e.target.value)} />
          <button type="submit" className="send-btn" aria-label="Kirim"><Send size={19} /></button>
        </form>
      </div>
    </div>
  )
}
