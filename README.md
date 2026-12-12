# Perfume Passport

One passport for every perfume in the world. Every fact has a source and a date, and every opinion
is labelled as an opinion.

This repo holds the curated catalogue, the public rules that turn notes into accords and find similar
perfumes, the Supabase database, and the app (React + Vite + Tailwind, in `app/`, hosted on Vercel).

## Where things are

| Path | What it holds |
| --- | --- |
| `catalogue/perfumes/*.yaml` | One file per passport. Every field carries a status and its sources. |
| `catalogue/notes.yaml` | The note vocabulary and the accord mapping table. |
| `catalogue/lists.yaml` | The fixed lists: families, accords, seasons, occasions, tags, bands. |
| `catalogue/houses.yaml` | Houses, named exactly as they spell themselves. |
| `src/rules/` | The accord rule (spec 3.4) and the similarity rule (spec 4.1). |
| `src/catalogue/` | Reading, validating, computing and loading the catalogue. |
| `supabase/migrations/` | The database schema, with row-level security on every table. |
| `app/` | The website: Discover, passport pages, My collection, How it works. |
| `catalogue-batches/` | Curation in progress: one folder per batch, merged with `npm run merge:batch`. |
| `docs/decisions.md` | Every rule or list change, and the open questions. |
| `docs/curation-brief.md` | The sourcing rules every curator follows. |
| `docs/shipping.md` | From this repo to the live site. |

## Commands

```bash
npm install
npm run validate        # check every catalogue file against the spec's rules
npm test                # rules, validator and sanity checks
npm run test:db         # schema + load + row-level security, against a local Postgres 16
npm run accords:report  # computed accords and similar perfumes for every passport
npm run coverage        # spec 5.2: does every filter have at least three perfumes?
npm run load -- --dry-run
DATABASE_URL=... npm run load   # write the catalogue to Supabase and recompute
```

## Running the app locally

```bash
cd app && npm install
npm run export:local    # writes src/data/catalogue.local.json from the catalogue files
npm run dev             # uses the local export (see .env.example for production settings)
```

## Adding or correcting a perfume

1. Add or edit `catalogue/perfumes/<id>.yaml`. The id is `house-name-concentration` in kebab case.
2. Every fact needs a status (`verified`, `disputed`, `not_verified`, `not_credited`, `not_reported`)
   and its source keys. Opinions (family, seasons, occasions, tags) are `editorial`.
3. `verified` needs one official source or two independent sources from different sites. Retailers never count.
4. Run `npm run validate`, open a pull request, review, merge, then `npm run load`.

The loader logs every changed field with its old and new value in `catalogue_changelog`. A removed
file retires the passport (`live = false`); nothing is deleted.

## Keys and secrets

- `DATABASE_URL` (the database owner's connection string) is used only by `npm run load`. It lives in
  your shell or CI secrets, never in the app or the repo.
- The app will use only the Supabase URL and anon key, which are public by design. The service-role key
  never reaches the browser.

## Status

Phases 1, 3, 4 and 6 built; Phase 2 (seed curation) in progress; Phase 5 waits for the live database.
See `docs/decisions.md` for open questions.
