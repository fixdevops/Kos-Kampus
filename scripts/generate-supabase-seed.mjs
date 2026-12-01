import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { CAMPUSES, KOSTS } from '../src/data.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outFile = path.join(__dirname, '..', 'supabase', 'migrations', '0002_seed_bojonegoro.sql')

const sqlString = (value) => `'${String(value ?? '').replace(/'/g, "''")}'`
const sqlJson = (value) => `${sqlString(JSON.stringify(value ?? []))}::jsonb`
const sqlNumber = (value, fallback = 0) => {
  const n = Number(value)
  return Number.isFinite(n) ? String(n) : String(fallback)
}
const sqlNullableNumber = (value) => {
  const n = Number(value)
  return Number.isFinite(n) ? String(n) : 'null'
}

const ownerIdFor = (index) => `00000000-0000-4000-8000-${String(index + 1).padStart(12, '0')}`

let sql = `-- Generated from src/data.js. Re-run scripts/generate-supabase-seed.mjs after changing demo data.
-- NOTE: These kosts are example seed data. Replace/review before production use.

set search_path = public;

`

for (const c of CAMPUSES) {
  sql += `insert into public.campuses (id, name, short_name, city, address, lat, lng)
values (
  ${sqlString(c.id)},
  ${sqlString(c.name)},
  ${sqlString(c.short)},
  ${sqlString(c.city)},
  ${sqlString(c.address)},
  ${sqlNumber(c.coords.lat)},
  ${sqlNumber(c.coords.lng)}
)
on conflict (id) do update set
  name = excluded.name,
  short_name = excluded.short_name,
  city = excluded.city,
  address = excluded.address,
  lat = excluded.lat,
  lng = excluded.lng,
  updated_at = now();

`
}

KOSTS.forEach((k, index) => {
  const ownerId = ownerIdFor(index)
  const owner = k.owner || {}

  sql += `insert into public.owners (id, name, phone, color, since)
values (
  ${sqlString(ownerId)},
  ${sqlString(owner.name || 'Pemilik ' + k.name)},
  ${sqlString(owner.phone || '')},
  ${sqlString(owner.color || '#0B5D4C')},
  ${sqlNullableNumber(owner.since)}
)
on conflict (id) do update set
  name = excluded.name,
  phone = excluded.phone,
  color = excluded.color,
  since = excluded.since,
  updated_at = now();

`

  sql += `insert into public.kosts (
  id, owner_id, name, type, city, area, address, price, rating, reviews,
  size, available, distance, landmark, campus_id, description,
  facilities, rules, badges, images, lat, lng, status
)
values (
  ${sqlString(k.id)},
  ${sqlString(ownerId)},
  ${sqlString(k.name)},
  ${sqlString(k.type)},
  ${sqlString(k.city)},
  ${sqlString(k.area || '')},
  ${sqlString(k.address)},
  ${sqlNumber(k.price)},
  ${sqlNumber(k.rating, 4)},
  ${sqlNumber(k.reviews, 0)},
  ${sqlString(k.size || '')},
  ${sqlNumber(k.available, 0)},
  ${sqlString(k.distance || '')},
  ${sqlString(k.landmark || '')},
  ${k.campusId ? sqlString(k.campusId) : 'null'},
  ${sqlString(k.description || '')},
  ${sqlJson(k.facilities)},
  ${sqlJson(k.rules)},
  ${sqlJson(k.badges)},
  ${sqlJson(k.images)},
  ${sqlNumber(k.coords?.lat)},
  ${sqlNumber(k.coords?.lng)},
  'verified'
)
on conflict (id) do update set
  owner_id = excluded.owner_id,
  name = excluded.name,
  type = excluded.type,
  city = excluded.city,
  area = excluded.area,
  address = excluded.address,
  price = excluded.price,
  rating = excluded.rating,
  reviews = excluded.reviews,
  size = excluded.size,
  available = excluded.available,
  distance = excluded.distance,
  landmark = excluded.landmark,
  campus_id = excluded.campus_id,
  description = excluded.description,
  facilities = excluded.facilities,
  rules = excluded.rules,
  badges = excluded.badges,
  images = excluded.images,
  lat = excluded.lat,
  lng = excluded.lng,
  status = excluded.status,
  updated_at = now();

`
})

fs.mkdirSync(path.dirname(outFile), { recursive: true })
fs.writeFileSync(outFile, sql)
console.log(`Wrote ${outFile}`)
