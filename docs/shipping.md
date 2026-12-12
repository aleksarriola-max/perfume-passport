# Shipping checklist

What it takes to go from this repo to the live site. Every step is scripted except the three account
connections, which only Aleks can make.

## 1. Accounts (Aleks, once)

- **Supabase**: connect the Supabase connector in Claude (or create a free project at supabase.com).
- **GitHub**: create an empty repo `perfume-passport`.
- **Vercel**: connected. Import the GitHub repo with **Root Directory = `app`**.

## 2. Database (Claude, via the Supabase connector)

1. Create the project (free tier; region closest to Aleks).
2. Apply `supabase/migrations/*.sql` in name order.
3. Load the catalogue: `DATABASE_URL=<owner connection string> npm run load`.
   The connection string stays in the shell; it is never committed or sent to the browser.
4. Run the live row-level-security check (the same cases as `tests/db.test.ts`): anon sees live
   passports only; user B can't read, change or forge user A's library rows.
5. Auth: enable email sign-in (magic link); set the site URL and redirect URL to the Vercel domain
   `/collection`.

## 3. App (Vercel)

Environment variables for Production and Preview:

| Key | Value |
| --- | --- |
| `VITE_DATA_SOURCE` | `supabase` |
| `VITE_SUPABASE_URL` | the project URL |
| `VITE_SUPABASE_ANON_KEY` | the anon key (public by design) |
| `VITE_COLLECTION_ENABLED` | `true` **only after** step 2.4 passes |

Build command `npm run build`, output `dist`. `app/vercel.json` rewrites routes to `index.html`.

## 4. Done check (spec Section 12), on the live URL

- Discover: search (accents, typos), every shown filter, note explorer, surprise stamp return results.
- `npm run coverage` passes for the live catalogue.
- Every passport renders with animation, accords, stamps, statuses, sources and similar perfumes.
- Collection: save, rate, note, sign out, sign in again: still there; a second account can't see it.
- Axe audit: zero violations at 1280 and 390 px.
