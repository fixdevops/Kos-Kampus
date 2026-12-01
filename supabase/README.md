# KOSKAMPUS Supabase

## Apply

```bash
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
```

or paste `migrations/0001_koskampus_schema.sql` then `migrations/0002_seed_bojonegoro.sql` into Supabase Dashboard → SQL Editor.

## Regenerate seed data

```bash
node scripts/generate-supabase-seed.mjs
```

The seed is generated from `src/data.js`. It creates 13 campuses + example verified kosts. **Review/replace example kosts before production.**

## Retrieval / "pengambilan"

Browser app uses anon key only after RLS policies are enabled. Never use `service_role` in Vite/browser code.

```bash
npm install @supabase/supabase-js
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY
```

```js
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
)

const { data: kosts, error } = await supabase
  .from('kosts')
  .select(`
    *,
    campus:campuses!kosts_campus_id_fkey (id,name,short_name,address,lat,lng),
    owner:owners!kosts_owner_id_fkey (name,phone,color,since)
  `)
  .eq('status', 'verified')
  .order('rating', { ascending: false })
```

Filter by campus:

```js
await supabase
  .from('kosts')
  .select('*, campus:campuses!kosts_campus_id_fkey(*)')
  .eq('status', 'verified')
  .eq('campus_id', 'c1') // UNIGORO
```

The web app in this repo currently uses `src/data.js` + `localStorage`; this schema is ready for wiring, but it is not automatically connected unless `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are added and the app is updated to call Supabase.
