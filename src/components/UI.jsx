import React, { useState } from 'react'
import clsx from 'clsx'
import {
  Bath, BedDouble, Check, ChevronRight, Clock, CookingPot, DoorOpen, Fan,
  Flame, Shield, Snowflake, SquareStack, Star, Table2, WashingMachine, Wifi, X,
} from 'lucide-react'

export const FACILITY_ICONS = {
  'WiFi': Wifi,
  'AC': Snowflake,
  'Kamar Mandi Dalam': Bath,
  'Kasur': BedDouble,
  'Lemari': DoorOpen,
  'Meja Belajar': Table2,
  'Dapur': CookingPot,
  'Laundry': WashingMachine,
  'Parkir': SquareStack,
  'CCTV': Shield,
  'Akses 24 Jam': Clock,
  'Air Panas': Flame,
}

export function FacilityIcon({ name, size = 18 }) {
  const Icon = FACILITY_ICONS[name] || Fan
  return <Icon size={size} strokeWidth={2} />
}

export function SafeImage({ src, alt, className = '', ...props }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div className={className} {...props} /> : (
    <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} {...props} />
  )
}

export function IconBtn({ children, onClick, label, className = '' }) {
  return <button type="button" className={clsx('icon-btn', className)} onClick={onClick} aria-label={label}>{children}</button>
}

export function SectionHead({ title, subtitle, action, onAction }) {
  return (
    <div className="section-head">
      <div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-sub">{subtitle}</p>}
      </div>
      {action && <button className="link" onClick={onAction}>{action} <ChevronRight size={14} /></button>}
    </div>
  )
}

export function EmptyState({ icon, title, description, action, onAction }) {
  return (
    <div className="empty">
      <div className="empty-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      {action && <button className="btn btn-soft" onClick={onAction}>{action}</button>}
    </div>
  )
}

export function Modal({ open, onClose, title, subtitle, children }) {
  if (!open) return null
  return (
    <div className="modal" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="backdrop" onClick={onClose} />
      <div className="modal-card">
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div className="modal-title">{title}</div>
            {subtitle && <p className="small muted">{subtitle}</p>}
          </div>
          <IconBtn onClick={onClose} label="Tutup"><X size={18} /></IconBtn>
        </div>
        <div style={{ marginTop: 16 }}>{children}</div>
      </div>
    </div>
  )
}

export function Toggle({ checked, onChange }) {
  return (
    <button type="button" role="switch" aria-checked={checked} className={clsx('toggle', checked && 'on')} onClick={() => onChange(!checked)}>
      <span />
    </button>
  )
}

export function Rating({ value, count, size = 13 }) {
  return (
    <span className="rating">
      <Star size={size} /> {value}
      {count != null && <span className="muted" style={{ fontWeight: 600 }}>({count})</span>}
    </span>
  )
}

export function Field({ label, children, hint }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {hint && <small className="tiny muted">{hint}</small>}
    </label>
  )
}

export function CheckMark({ checked }) {
  return <span className="check">{checked && <Check size={12} strokeWidth={3} />}</span>
}
