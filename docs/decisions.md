# Decisions log

Every change to a rule, a fixed list or the mapping table is recorded here (spec 3.4, 3.6, 4.1).
Newest first. "Open" means waiting for Aleks.

| ID | Date | Status | Decision |
| --- | --- | --- | --- |
| QA-001 | 2026-12-13 | Done | **Independent fact-check of 16 random passports** (about 156 facts against their cited sources). 15 of 16 hold up. Elizabeth Arden Sunflowers failed: its house page supports only 3 of 9 notes and no layers, so it is now a draft. Substantive error rate about 6% of facts, all in that one file; about 10% counting minor wording problems, which are fixed. Coco Noir's perfumer is now disputed. |
| D-014 | 2026-12-12 | Done | **A recomposition sold under an old name is its own launch.** L'Interdit (2018) and Gentleman Eau de Parfum (2017 Gentleman Givenchy line) are new compositions, so their launch year is the new one, not 1957 or 1974. |
| D-015 | 2026-12-13 | Done | **Plain "moss" stays `moss`.** Only "oakmoss" or "treemoss" named by the house becomes those notes. Sclarene maps woody + amber (was amber + woody). |
| O-002 | 2026-12-13 | Done (D-017) | **Concentration from the house's word "perfume".** Kilian calls Angels' Share and Love, Don't Be Shy only "perfume"; retailers say EDP. Both have full house pyramids. Accept the retailer concentration when the house gives none? Default: no, they stay skipped. |
| O-001 | 2026-12-12 | **Open (for Aleks)** | **Single-molecule perfumes** (Escentric Molecules Molecule 01 = Iso E Super only) can never reach the 4-note minimum. Options: exempt them with a labelled "single material" passport, or leave them out of v1. Default until decided: left out. |
| D-012 | 2026-12-13 | Done | **Vetiver maps woody + smoky**, not woody + green. Vetiver reads earthy and smoky; with green, Lalique Encre Noire computes no smoky. Applied to the whole catalogue in one change once batches 01-10 are merged, so batch vocabularies don't conflict. |
| D-011 | 2026-12-12 | Done | **Partial house pyramids:** if the house labels a pyramid with 4+ notes, keep it and list other house-named notes as excluded; if fewer than 4, use one unlayered list of all house-named notes and record the pyramid in review_notes. |
| D-010 | 2026-12-12 | Done | **Licensees count as official.** A company that makes and sells a house's fragrances under licence (e.g. Interparfums for Lacoste) is an official source for those fragrances. |
| D-013 | 2026-12-12 | **Open (for Aleks)** | **Weight shared notes by rarity?** Common notes (bergamot, jasmine, musk, patchouli, pink pepper) let Aventus score 11 against Lancôme Idôle under any threshold. Option: count a shared note as more than 1 point when few perfumes contain it. This changes the rule, not a constant, so it waits for Aleks. |
| D-009 | 2026-12-12 | Done | **Similarity threshold raised to score 8 and 3 shared accords** (was 6 and 2), tuned on 95 live passports: matches per perfume fell from 4.91 to 4.18 and pairs like Bleu de Chanel/Miss Dior and Bleu/Angel dropped out, while Sauvage/Dylan Blue and Y/Eros stay. 5 passports now show "nothing else smells quite like this yet". Before that: Aventus scores 6 against Shalimar (shared accords citrus, floral; shared notes bergamot, jasmine) and is shown as similar. Options: raise `MIN_SCORE` to 7; or require 3 shared accords; or retest once the seed is loaded (Phase 5). Pinned by an expected-fail test in `tests/catalogue.test.ts`. |
| D-008 | 2026-12-12 | Done | **Accord ties now go base-first** (the accord whose notes sit lowest wins), option (a) below. Aventus now computes fruity, citrus, musky, smoky, woody. The spec 3.4 and 4.2 worked examples keep the same accords in a new order (3.4: amber, woody, sweet, aromatic, citrus; 4.2: amber, spicy, woody, citrus, aromatic); spec text updated to match. Original problem: Aventus computes as fruity, citrus, fresh, green, floral: no smoky, which spec 4.3 says any honest description includes. Birch is its only smoky note and sits in the base, so the top-first tie-break puts smoky behind four top/heart accords at the same score. A mapping change can't fix this honestly. Smoky, leathery and musky also reach zero pilot perfumes. Options: (a) break ties base-first (the notes that last); (b) break ties by contributing notes before layer; (c) keep the rule and accept it. Pinned by an expected-fail test. |
| D-007 | 2026-12-12 | **Open** | Added `mineral` (flint) and `aldehydic` (aldehydes) to `note_families`. Both pilot notes had no fitting family. |
| D-006 | 2026-12-12 | Default | First-release size waits for Aleks's own timing of three pilot passports. |
| D-005 | 2026-12-12 | Default | No links to Fragrantica or Parfumo until they confirm a plain "read more" link is welcome. |
| D-004 | 2026-12-12 | Default | Similarity constants unchanged (`MIN_SCORE` 6, `MIN_SHARED_ACCORDS` 2); retest in Phase 5. See D-009. |
| D-003 | 2026-12-12 | Default | A staff answer in the Q&A on a house's own product page counts as an official source, with its own source kind `official_qa` so it stays visible. |
| D-002 | 2026-12-12 | Default | Minimum verified notes to ship stays at 4 (`MIN_NOTES_TO_SHIP`). |
| D-001 | 2026-12-12 | Default | Passports without published layers: (a) the passport page gets an unlayered notes view that unfolds as well as the pyramid; (b) a note order taken from the house's own description is allowed, stored as `notes.basis: house_prose` and labelled on the page. Retailer pyramids are never used for layers. |
| D-000 | 2026-12-12 | Done | Catalogue format is YAML, one file per perfume, because it is the easiest format to read and review in a pull request, and it allows comments next to the data. |

"Default" decisions were taken from Claude's Phase 0 recommendations when Aleks said "start". Any of them can be overturned.

## D-016 Hosting and database move to Cloudflare (2026-12-13)
Aleks's Supabase free tier is full (3 projects), so the project runs entirely on Cloudflare's free tier.
- The catalogue is built from the YAML into the site on every deploy, so the public pages need no database and can never show data that differs from the repo.
- D1 holds only reader data: accounts, passkeys, sessions, collection.
- Sign-in is by passkey (WebAuthn), chosen by Aleks over GitHub sign-in and email links: free, no email service, no passwords.
- Without Postgres row-level security, the rule is enforced in code: every collection query takes the user id from the session, never from the request. Tested in `tests/api.test.ts` and `scripts/e2e-passkeys.py`.

## D-017 "Perfume" and "Perfume Oil" are concentrations (Aleks, 2026-12-15)
When the house's own label is just "Perfume" (Kilian, Louis Vuitton, Clive Christian's "20% perfume
concentration"), the concentration is **Perfume**. When the house sells it as an oil, it's **Perfume Oil**.
Retailer labels such as "EDP" are still never used. Resolves O-002.

## D-018 Polo Blue moves to the Eau de Parfum (Aleks, 2026-12-15)
Ralph Lauren has discontinued Polo Blue EDT, so the passport is rebuilt as Polo Blue Eau de Parfum from the current house page.

## D-019 New passports need a current official page (Aleks, 2026-12-15)
From batch 12, a perfume is added only if its house has a current official product page for it.
Existing passports whose house page has gone (Davidoff Cool Water Woman, Elizabeth Arden Green Tea)
stay as they are, on their earlier official sources.

## D-020 Every concentration a house sells is its own passport (Aleks, 2026-12-15)
Added to lists.yaml: Eau de Toilette Intense, Eau de Parfum Intense, Parfum Intense, Elixir, Absolu,
Extrait de Parfum, Eau Fraîche, Cologne Intense, Body Mist, Hair Mist, Attar, Solid Perfume.
The concentration is always the house's own label. Sauvage Elixir, Y Elixir and similar flankers get
their own passports.

Also added (D-020, 2026-12-15): Fragrance Mist (Victoria's Secret's label) and Fine Fragrance Mist (Bath & Body Works').
Also added (D-020, 2026-12-16): Cologne Absolue (Atelier Cologne's label).

## D-021 Melon notes stay fruity first, aquatic second (Aleks, 2026-12-16)
Aleks asked to follow how people describe the note. Perfume references and writers describe melon and
watermelon as both fruity and watery/aquatic (perfumery guides file them as "fruity aquatic"), so the
mapping is kept. A perfume that lists two melon notes will lean fruity/aquatic; that reflects its house list.

## D-022 Deo Parfum is a concentration; Mmmm... keeps its 9 notes (Aleks, 2026-12-20)
Natura labels every Essencial product "Deo Parfum", so that is the house's own label and is added to
lists.yaml (D-020: the concentration is always the house's label). The Essencial line (Masculino,
Feminino and the others) gets one passport per product, from natura.com.br.
Juliette Has a Gun Mmmm... keeps all 9 notes: the house's own "Perfume notes" text names the
materials, and layer order is the only thing house_prose rules out (basis stays unlayered).

## D-023 Answers on open items (Aleks, 2026-12-20)
- Serge Lutens Fils de Joie is added (it is a Serge Lutens perfume; Etat Libre d'Orange's Fils de Dieu is not added for now).
- Lancôme Ô d'Azur is dropped: no current official page (D-019).
- Maison Louis Marie No.09 stays as Vallée de Farney.
- Maison Louis Marie sells each number as Eau de Parfum and Perfume Oil; every concentration is its own passport (D-020), so all the oils are added too.

## D-024 Miss Dior Parfum uses 1947 (Aleks, 2026-12-20)
Aleks asked for consistency across the Miss Dior passports, so Miss Dior Parfum carries 1947 like the
Eau de Parfum and the Originale (Dior's own page says Miss Dior was born in 1947). The 2024 Kurkdjian
composition is recorded in review_notes. Note: this sits apart from D-014 (a recomposition sold under
an old name is its own launch), which the Miss Dior Eau de Parfum passport also does not follow.

## D-025 Esprit de Parfum and Essence de Parfum are concentrations (Aleks, 2026-12-21)
Dior sells part of its Collection Privée as "Esprit de Parfum" and Hermès sells some perfumes as "Essence de parfum".
Both labels are added to the concentration list, as Deo Parfum was (D-022). Hair Perfume and All Over Body Spray are
not added for now, so those products stay out.

## D-026 Concentrated Oil and Dehn al Oud are concentrations; Zoologist 20%+ counts as Extrait (Aleks, 2026-12-23)
Ahmed Al Maghribi labels its oils "Concentrated Oil" and "Dehn al Oud" on its own pages, so both labels are added to
lists.yaml (D-020: the concentration is always the house's label) and each oil is its own passport.
Zoologist's pages state only a percentage. Its own FAQ names six perfumes as Extrait de Parfum and treats the 20% line
as the Extrait line, so a Zoologist product stated at 20% or more is stored as Extrait de Parfum, with the product page
(percentage) and the FAQ as sources. Products at 12-18% stay out until the house names a concentration.
