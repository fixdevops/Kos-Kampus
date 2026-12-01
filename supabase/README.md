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

Kost retrieval is wired when `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are added. If the DB is empty/unavailable, the app falls back to bundled demo kosts + `localStorage`. App-local bookings/favorites/chat are still not backed by Supabase writes unless you add that separately.

## Google login

The app uses **Supabase Auth** `signInWithOAuth({ provider: 'google' })` when Supabase is configured.

In Supabase Dashboard:

1. Authentication → Providers → Google → enable.
2. Add Google OAuth Client ID + Secret (from Google Cloud). You do **not** need `VITE_GOOGLE_WEB_CLIENT_ID` for the Supabase path.
3. Authentication → URL Configuration → add redirects:
   - `http://localhost:5173`
   - your production web origin
   - `com.koskampus.app://auth-callback` for Android
4. Android scheme `com.koskampus.app` + host `auth-callback` is in `android/app/src/main/AndroidManifest.xml`.
5. `0001_koskampus_schema.sql` creates `profiles` + `on_auth_user_created` trigger.
