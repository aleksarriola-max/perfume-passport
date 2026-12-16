# Curation brief (Phase 2)

You are curating one batch of Perfume Passport's seed catalogue: about 25 perfumes, each turned into
one YAML file where every fact has a source and a date. Accuracy beats coverage. A perfume you can't
verify ships as a draft or is skipped, with the reason written down. Never guess.

Today's date for `accessed:` fields is **2026-12-12**.

## Read first (in the repo at /home/claude/perfume-passport)

- `README.md`, then `docs/decisions.md` (the rulings below come from there).
- `catalogue/lists.yaml` (fixed lists), `catalogue/notes.yaml` (vocabulary + accord mapping), `catalogue/houses.yaml`.
- Three finished examples: `catalogue/perfumes/creed-aventus-edp.yaml` (layered, disputed perfumer),
  `catalogue/perfumes/hermes-terre-d-hermes-edt.yaml` (unlayered, notes from two press sources),
  `catalogue/perfumes/chanel-bleu-de-chanel-edp.yaml` (official Q&A source).

## Your folder

`catalogue-batches/batch-NN/` (NN is your batch number). Write only inside it:

- `perfumes/<id>.yaml`: one file per perfume. Use the `id` from `assignments.csv`.
- `notes.yaml`: notes you need that are **not** already in `catalogue/notes.yaml`. Same format.
- `houses.yaml`: houses not already in `catalogue/houses.yaml`, keyed by the `house_key` in assignments.
- `skipped.csv`: header `id,reason`, one line per assignment you can't do (not on sale, can't be identified, sources blocked).
- `REPORT.md`: see the end of this brief.

Don't edit anything outside your folder. Don't run git. Run `npm run validate:batch -- NN` from the repo
root as often as you like; you're done only when it reports **0 errors**.

You can reach the web only with the WebSearch and WebFetch tools (the shell has no internet).

## Sources: what counts

| Kind | Use | Counts toward "verified"? |
| --- | --- | --- |
| `official` | The house's own site or press release | Yes, on its own |
| `official_qa` | A staff answer in the Q&A on the house's own product page | Yes, on its own |
| `press` | Newspapers, magazines, WWD, AFP, Now Smell This, Bois de Jasmin, launch coverage | Two from different sites |
| `reference` | Wikipedia, perfume encyclopaedias (e.g. Perfume Intelligence) | Two from different sites, together with press |
| `retailer` | Shops (Sephora, Harrods, The Perfume Shop...) | **Never**. Retailers copy one text. Record one only as context, if at all. |

**Never use, cite or link**: Fragrantica, Parfumo, Basenotes' database, FragDB, ParfumDB, any scraped
dataset, or Scento (a lookup aid at most, never a source). Their terms forbid copying. A Wikipedia
note pyramid that cites Fragrantica is **not** an independent source for notes; it's fine for years
and perfumers when it cites press.

Record facts, never prose. Don't copy marketing sentences into any file. Write `review_notes` in your own words.

## Rulings (decisions D-001 to D-003, and the Phase 0 pilot)

1. **Notes the house names in its own description** are verified. Generic words ("citrus notes",
   "woods", "ambery", "floral accord" with no material) are **not** notes.
2. **A house's ingredient list (INCI)** is not a note claim. Ignore it.
3. **Layers:** use `basis: published` only when the house (or two independent sources) labels top/heart/base.
   Use `basis: house_prose` when the house's own text gives an explicit order ("opens with X, then Y,
   drying down to Z"), and only then. Otherwise `basis: unlayered` with one list. Never take layers from retailers.
4. **Synonyms:** same material, different origin or spelling = one note with a `display` variant
   ("Calabrian Bergamot" → note `bergamot`, display "Calabrian Bergamot"). Different materials stay
   separate (pink pepper ≠ black pepper ≠ Sichuan pepper). "Pepper" alone stays `pepper`. Drop "accord"
   suffixes into `display` ("Pineapple Accord" → `pineapple`).
5. **Current formula only.** If the only full note lists describe the original launch formula and the
   house's current page differs, use the current page. Note reformulations in `formula_note` when a
   source documents one.
6. **One passport per house + name + concentration.** The assignment gives the concentration. If that
   version isn't sold any more but another concentration is clearly the one people mean, use it,
   change the `id` suffix to match, and say so in REPORT.md.
7. **Disputes:** when trusted sources disagree (launch year, perfumer), set `status: disputed`, show
   the value you judge most likely, and put the other claim with its sources in `other`.
8. **Perfumer:** `not_credited` if the house names no one and no press credits anyone.
9. **Launch year** is the year the original was first released, even for a later concentration.
10. **Longevity and sillage:** always `status: not_reported` in this phase.
11. **Image:** always `status: placeholder`.

## Ship rule (spec 5.1)

`live: true` only if concentration is verified, there are **at least 4** verified or disputed notes,
and family, seasons, occasions and tags are filled. Otherwise `live: false` and say why in `review_notes`.
The validator enforces this.

## Editorial fields (your drafts, labelled)

`family`, `seasons`, `occasions`, `tags` are `status: editorial`, values only from `catalogue/lists.yaml`.
Tags: two to four. Base them on the verified notes and how the house describes the scent. Add this line
to `review_notes` on every file: "Editorial values are a curator draft for Aleks to overwrite."

## Vocabulary

Before adding a note, check `catalogue/notes.yaml` and other batches can't see yours, so keep names
plain and lower case. Each new note gets `family` (from `note_families`), `layer_habit`, one `primary`
accord and at most one `secondary` accord, both from the 15 accords in `lists.yaml`. Map by how the
material actually smells. **Never change an existing entry in `catalogue/notes.yaml`**; if you think
one is wrong, say so in REPORT.md.

After validating, look at the computed accords the validator prints. If one plainly misrepresents a
perfume, fix the mapping of a note **you added**, or report it. Don't bend the data to fit.

## Effort

Aim for 6 to 10 lookups per perfume: house page first, then press or reference for year, perfumer and
any second sources. If a house site blocks you, try another regional page of the same site once, then
press. If a perfume still can't reach 4 verified notes, write it as a draft and move on.

## REPORT.md

Keep it short:

- Counts: files written, live, draft, skipped.
- Drafts and skipped, each with its reason.
- Notes you added to the vocabulary.
- Any changed id/concentration and why.
- Doubts: anything a reviewer should double-check, and any computed accords that look wrong.

## Added 2026-12-15 (D-017, D-019)
- Only add a perfume if the house has a **current official product page** for it (any country version). No current page: skip it, with the reason.
- If the house labels it only "Perfume", use concentration **Perfume**; if it's sold as an oil, **Perfume Oil**. Never take the concentration from a retailer.
