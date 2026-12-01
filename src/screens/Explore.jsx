import React, { useEffect, useMemo, useState } from 'react'
import { ArrowUpDown, Check, ChevronDown, LayoutGrid, List, MapPin, RotateCcw, Search, SlidersHorizontal, Sparkles, Star, X } from 'lucide-react'
import { useApp } from '../store'
import { ALL_FACILITIES, CAMPUS_OPTIONS, CITIES, DEFAULT_FILTERS, KOSTS, TYPES } from '../data'
import { compactRupiah, rupiah } from '../utils'
import KostCard from '../components/KostCard'
import { CheckMark, EmptyState, FacilityIcon } from '../components/UI'

const SORTS = [
  { value: 'rekomendasi', label: 'Rekomendasi' },
  { value: 'harga-asc', label: 'Harga terendah' },
  { value: 'harga-desc', label: 'Harga tertinggi' },
  { value: 'rating', label: 'Rating tertinggi' },
  { value: 'terdekat', label: 'Paling dekat' },
]

function paramsToFilters(params) {
  const f = { ...DEFAULT_FILTERS }
  if (params.search) f.search = params.search
  if (params.campus) f.campus = params.campus
  if (params.city) f.city = params.city
  if (params.type) f.type = params.type
  if (params.sort) f.sort = params.sort
  if (params.facility) f.facilities = [params.facility]
  return f
}

export default function Explore() {
  const { route, navigate, recentSearches, addRecentSearch, showToast } = useApp()
  const [filters, setFilters] = useState(() => paramsToFilters(route.params || {}))
  const [draft, setDraft] = useState(filters)
  const [sheet, setSheet] = useState(false)
  const [sortOpen, setSortOpen] = useState(false)
  const [view, setView] = useState('grid')
  const paramsKey = JSON.stringify(route.params || {})

  useEffect(() => {
    const f = paramsToFilters(route.params || {})
    setFilters(f); setDraft(f)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramsKey])

  const results = useMemo(() => {
    const q = filters.search.trim().toLowerCase()
    let list = KOSTS.filter((k) => {
      if (q && !`${k.name} ${k.area} ${k.city} ${k.landmark} ${k.campus || ''} ${k.address}`.toLowerCase().includes(q)) return false
      if (filters.campus !== 'Semua Kampus' && k.campus !== filters.campus) return false
      if (filters.city !== 'Semua Daerah' && k.city !== filters.city) return false
      if (filters.type !== 'Semua' && k.type !== filters.type) return false
      if (k.price < filters.minPrice || k.price > filters.maxPrice) return false
      if (filters.minRating && k.rating < filters.minRating) return false
      if (!filters.facilities.every((f) => k.facilities.includes(f))) return false
      if (route.params?.verified && !k.badges.includes('Terverifikasi')) return false
      if (route.params?.promo && !k.badges.includes('Promo')) return false
      return true
    })
    if (filters.sort === 'harga-asc') list = [...list].sort((a, b) => a.price - b.price)
    if (filters.sort === 'harga-desc') list = [...list].sort((a, b) => b.price - a.price)
    if (filters.sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    if (filters.sort === 'terdekat') list = [...list].sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))
    return list
  }, [filters, route.params])

  const activeCount = [
    filters.search !== DEFAULT_FILTERS.search, filters.campus !== DEFAULT_FILTERS.campus, filters.city !== DEFAULT_FILTERS.city,
    filters.type !== DEFAULT_FILTERS.type, filters.minPrice !== DEFAULT_FILTERS.minPrice,
    filters.maxPrice !== DEFAULT_FILTERS.maxPrice, filters.facilities.length > 0,
    filters.minRating > 0,
  ].filter(Boolean).length

  const openSheet = () => { setDraft(filters); setSheet(true) }
  const apply = () => {
    setFilters(draft); setSheet(false)
    if (draft.search.trim()) addRecentSearch(draft.search)
    showToast(`${results.length} kost ditemukan`)
  }
  const reset = () => { setDraft({ ...DEFAULT_FILTERS }); setFilters({ ...DEFAULT_FILTERS }) }
  const toggleFac = (f) => setDraft((d) => ({ ...d, facilities: d.facilities.includes(f) ? d.facilities.filter((x) => x !== f) : [...d.facilities, f] }))

  const searchSubmit = (e) => {
    if (e.key === 'Enter') {
      setFilters((f) => ({ ...f, search: e.target.value }))
      addRecentSearch(e.target.value)
    }
  }

  return (
    <div className="page">
      <div style={{ marginBottom: 12 }}>
        <div className="tiny muted kicker">KOSTKAMPUS / JELAJAH</div>
        <h1 style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-.5px', marginTop: 3 }}>Jelajah kost</h1>
      </div>

      <div className="row" style={{ gap: 8 }}>
        <div className="search-bar grow">
          <Search size={18} color="#6E817B" />
          <input placeholder="Cari kost, area, atau kampus" value={filters.search} onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))} onKeyDown={searchSubmit} />
          {filters.search && <button onClick={() => setFilters((f) => ({ ...f, search: '' }))} aria-label="Hapus"><X size={16} /></button>}
        </div>
        <button className="icon-btn" onClick={openSheet} aria-label="Filter">
          <SlidersHorizontal size={19} />{activeCount > 0 && <span className="badge-dot" />}
        </button>
      </div>

      <div className="chip-scroll" style={{ marginTop: 12 }}>
        {TYPES.map((t) => (
          <button key={t} className={`chip ${filters.type === t ? 'active' : ''}`} onClick={() => setFilters((f) => ({ ...f, type: t }))}>{t}</button>
        ))}
      </div>

      {recentSearches.length > 0 && (
        <div className="row wrap" style={{ marginTop: 11 }}>
          <span className="tiny muted">Pencarian terakhir:</span>
          {recentSearches.slice(0, 4).map((r) => <button key={r} className="badge gray" onClick={() => setFilters((f) => ({ ...f, search: r }))}>{r}</button>)}
        </div>
      )}

      <div className="results-head">
        <div>
          <strong style={{ fontSize: 14 }}>{results.length} kost ditemukan</strong>
          <p className="tiny muted">{filters.campus !== 'Semua Kampus' ? `dekat ${filters.campus}` : filters.city !== 'Semua Daerah' ? `di ${filters.city}` : 'di semua kampus Bojonegoro'} · {activeCount} filter aktif</p>
        </div>
        <div className="row" style={{ gap: 6 }}>
          <button className="chip soft" onClick={() => setSortOpen(!sortOpen)}><ArrowUpDown size={13} /> {SORTS.find((s) => s.value === filters.sort)?.label} <ChevronDown size={13} /></button>
          <button className="icon-btn" onClick={() => setView(view === 'grid' ? 'list' : 'grid')} aria-label="Ubah tampilan">
            {view === 'grid' ? <List size={17} /> : <LayoutGrid size={17} />}
          </button>
        </div>
      </div>

      {sortOpen && (
        <div className="card pad" style={{ marginBottom: 12 }}>
          {SORTS.map((s) => (
            <button key={s.value} className="list-row" onClick={() => { setFilters((f) => ({ ...f, sort: s.value })); setSortOpen(false) }}>
              <span className="rt"><strong>{s.label}</strong></span>
              {filters.sort === s.value && <Check size={16} color="var(--primary)" />}
            </button>
          ))}
        </div>
      )}

      {results.length === 0 ? (
        <EmptyState
          icon={<Search size={32} />}
          title="Belum ada kost cocok"
          description="Coba ubah kata kunci, kota, atau longgarkan filter untuk melihat lebih banyak pilihan."
          action="Reset filter"
          onAction={reset}
        />
      ) : (
        <div className={view === 'grid' ? 'kost-grid' : ''} style={view === 'list' ? { display: 'flex', flexDirection: 'column', gap: 12 } : undefined}>
          {results.map((k) => <KostCard key={k.id} kost={k} />)}
        </div>
      )}

      {sheet && (
        <div className="filter-sheet" onClick={(e) => e.target === e.currentTarget && setSheet(false)}>
          <div className="backdrop" onClick={() => setSheet(false)} />
          <div className="sheet-content">
            <div className="sheet-grab" />
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div><h2 className="section-title">Filter pencarian</h2><p className="section-sub">Sesuaikan dengan kebutuhanmu</p></div>
              <button className="icon-btn" onClick={() => setSheet(false)} aria-label="Tutup"><X size={18} /></button>
            </div>
            <div className="divider" />
            <label className="field"><span>Kampus terdekat</span>
              <select className="select" value={draft.campus} onChange={(e) => setDraft((d) => ({ ...d, campus: e.target.value }))}>
                {CAMPUS_OPTIONS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label className="field"><span>Kota</span>
              <select className="select" value={draft.city} onChange={(e) => setDraft((d) => ({ ...d, city: e.target.value }))}>
                {CITIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label className="field"><span>Jenis penghuni</span>
              <div className="chip-scroll" style={{ margin: 0 }}>
                {TYPES.map((t) => <button key={t} className={`chip ${draft.type === t ? 'active' : ''}`} onClick={() => setDraft((d) => ({ ...d, type: t }))}>{t}</button>)}
              </div>
            </label>
            <div className="field">
              <span>Rentang harga per bulan</span>
              <div className="range-row">
                <input className="input" type="number" value={draft.minPrice} onChange={(e) => setDraft((d) => ({ ...d, minPrice: Number(e.target.value) }))} placeholder="Min" />
                <span className="muted">–</span>
                <input className="input" type="number" value={draft.maxPrice} onChange={(e) => setDraft((d) => ({ ...d, maxPrice: Number(e.target.value) }))} placeholder="Maks" />
              </div>
              <input type="range" min="0" max="4000000" step="100000" value={draft.maxPrice} onChange={(e) => setDraft((d) => ({ ...d, maxPrice: Number(e.target.value) }))} style={{ marginTop: 10 }} />
              <div className="row small muted" style={{ justifyContent: 'space-between' }}><span>{rupiah(draft.minPrice)}</span><span>{rupiah(draft.maxPrice)}</span></div>
            </div>
            <div className="field">
              <span>Rating minimum</span>
              <div className="chip-scroll" style={{ margin: 0 }}>
                {[0, 4, 4.5, 4.8].map((r) => <button key={r} className={`chip ${draft.minRating === r ? 'active' : ''}`} onClick={() => setDraft((d) => ({ ...d, minRating: r }))}>{r === 0 ? 'Semua' : <><Star size={12} fill="currentColor" /> {r}+</>}</button>)}
              </div>
            </div>
            <div className="field">
              <span>Fasilitas</span>
              <div className="fac-grid">
                {ALL_FACILITIES.map((f) => (
                  <button key={f} className={`fac-toggle ${draft.facilities.includes(f) ? 'on' : ''}`} onClick={() => toggleFac(f)}>
                    <CheckMark checked={draft.facilities.includes(f)} /><FacilityIcon name={f} size={15} /> {f}
                  </button>
                ))}
              </div>
            </div>
            <div className="row" style={{ gap: 10, marginTop: 8 }}>
              <button className="btn btn-outline" onClick={reset} style={{ flex: 1 }}><RotateCcw size={16} /> Reset</button>
              <button className="btn" onClick={apply} style={{ flex: 2 }}><Sparkles size={16} /> Terapkan Filter</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
