export const rupiah = (n) => 'Rp' + new Intl.NumberFormat('id-ID').format(n)

export const compactRupiah = (n) => n >= 1000000 ? `${(n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1)} jt` : `${Math.round(n / 1000)} rb`

export const facilityIcon = (name) => ({
  'WiFi': 'wifi',
  'AC': 'snow',
  'Kamar Mandi Dalam': 'bath',
  'Kasur': 'bed',
  'Lemari': 'closet',
  'Meja Belajar': 'desk',
  'Dapur': 'kitchen',
  'Laundry': 'laundry',
  'Parkir': 'parking',
  'CCTV': 'cctv',
  'Akses 24 Jam': 'clock',
  'Air Panas': 'hot',
}[name] || 'check')

export function openExternal(url) {
  try {
    // Dynamically imported to keep the web build lightweight and testable in browsers.
    import('@capacitor/browser').then(({ Browser }) => Browser.open({ url }).catch(() => window.open(url, '_blank')))
      .catch(() => window.open(url, '_blank'))
  } catch {
    window.open(url, '_blank')
  }
}

export function shareApp(title, text, url = 'https://koskampus.app') {
  import('@capacitor/share').then(async ({ Share }) => {
    await Share.share({ title, text, url, dialogTitle: 'Bagikan KOSKAMPUS' })
  }).catch(async () => {
    if (navigator.share) {
      try { await navigator.share({ title, text, url }) } catch { /* user cancelled */ }
    } else {
      showClipboard(url)
    }
  })
}

function showClipboard(text) {
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).catch(() => {})
}

export const mapsUrl = (kost) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(kost.address)}`

export function formatDate(dateString) {
  if (!dateString) return '-'
  const d = new Date(dateString)
  if (Number.isNaN(d.getTime())) return dateString
  return d.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}

export function todayISO() {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().split('T')[0]
}
