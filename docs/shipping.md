# Shipping Perfume Passport (Cloudflare)

Everything runs on Cloudflare's free tier. No Supabase or Vercel account is needed.

| Part | Where | Notes |
|---|---|---|
| Site | Cloudflare Pages project `perfume-passport` → https://perfume-passport.pages.dev | Connected to GitHub `aleksarriola-max/perfume-passport`; every push to `main` deploys. |
| Build | `npm run build:site` → output `app/dist` | Validates the catalogue, exports it to `app/src/data/catalogue.local.json`, builds the app. A catalogue error stops the deploy. |
| Catalogue data | Bundled into the site | Built from `catalogue/` on every deploy. No database involved. |
| Collection API | Pages Function `functions/api/[[path]].ts` → `src/server/api.ts` | Passkey sign-in (WebAuthn), sessions, collection. |
| Database | D1 `perfume-passport` (id in `wrangler.toml`) | Bound as `DB` by `wrangler.toml`. Schema: `d1/migrations/`. |

## Changing the D1 schema
Add a new file to `d1/migrations/`, then run it once on the live database: either
`npx wrangler d1 migrations apply perfume-passport --remote` (needs `wrangler login`), or paste the SQL into
Cloudflare dashboard → D1 → perfume-passport → Console.

## Privacy checks (spec 7.3) before the collection is switched on
1. `npm test` runs `tests/api.test.ts`: cross-account isolation, forged and expired sessions, account deletion, input and cross-site guards, against a real local D1.
2. `npx wrangler pages dev` and `python3 scripts/e2e-passkeys.py`: two readers in real Chrome with virtual passkeys.
3. On the live site: `/api/library` signed out returns 401, a cross-site write returns 403.
4. Then `app/.env.production` sets `VITE_COLLECTION_ENABLED=true`.

## Supabase (kept, not used)
`supabase/` and `VITE_DATA_SOURCE=supabase` still work if the project ever moves back to Postgres.
