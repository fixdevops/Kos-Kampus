import { createClient } from '@supabase/supabase-js'
import { CAMPUSES } from './data'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Browser uses anon key only. Never put service_role in VITE_* / frontend env.
export const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null

export async function fetchVerifiedKosts() {
  if (!supabase) return null

  const { data, error } = await supabase
    .from('kosts')
    .select(`
      id,name,type,city,area,address,price,rating,reviews,size,available,distance,landmark,
      campus_id,description,facilities,rules,badges,images,lat,lng,status,
      campus:campuses!kosts_campus_id_fkey(name,short_name),
      owner:owners!kosts_owner_id_fkey(name,phone,color,since)
    `)
    .eq('status', 'verified')
    .order('rating', { ascending: false })

  if (error) {
    console.warn('Supabase kosts unavailable; using local fallback', error.message)
    return null
  }
  if (!Array.isArray(data) || data.length === 0) return null

  return data.map((k) => {
    const campus = CAMPUSES.find((c) => c.id === k.campus_id)
    return {
      id: k.id,
      name: k.name,
      type: k.type,
      city: k.city,
      area: k.area || '',
      address: k.address,
      price: Number(k.price || 0),
      rating: Number(k.rating || 0),
      reviews: Number(k.reviews || 0),
      size: k.size || '',
      available: Number(k.available || 0),
      distance: k.distance || '',
      landmark: k.landmark || k.campus?.short_name || campus?.short || '',
      campusId: k.campus_id || undefined,
      campus: k.campus?.name || campus?.name || k.landmark || '',
      description: k.description || '',
      facilities: Array.isArray(k.facilities) ? k.facilities : [],
      rules: Array.isArray(k.rules) ? k.rules : [],
      badges: Array.isArray(k.badges) ? k.badges : [],
      images: Array.isArray(k.images) && k.images.length ? k.images : [],
      coords: { lat: Number(k.lat), lng: Number(k.lng) },
      owner: {
        name: k.owner?.name || 'Pemilik kost',
        phone: k.owner?.phone || '',
        color: k.owner?.color || '#0B5D4C',
        since: k.owner?.since || '2026',
      },
    }
  })
}
