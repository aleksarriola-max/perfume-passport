# Batch 15 report

**Counts:** 12 files written (11 live, 1 draft). 4 skipped (1 already in the catalogue, 3 not possible). `npx tsx scripts/validate-batch.ts 15` reports 0 errors (it counts 13 files because the Égoïste Platinum assignment id matches the existing catalogue file), and `npm run validate` reports 0 errors (267 perfumes).

**Assignments file:** batch 15's assignments.csv came without `id` and `house_key` columns. As in batches 13 and 14, I added both in front of the original columns (house,name,concentration) and changed nothing else. Ids use catalogue house keys and suffixes (`-edp`, `-edt`, `-cologne`; `-and-` for "&", as in the other Jo Malone ids). Tommy Hilfiger got the key `tommy-hilfiger`, but it was skipped, so no house entry was added.

**Draft**
- guerlain-aqua-allegoria-mandarine-basilic-edt: only 3 notes. The US and UK Guerlain pages name mandarin, basil and green tea, plus generic "woody notes".

**Skipped**
- chanel-egoiste-platinum-edt: already in the catalogue under the same id (name "Platinum Égoïste").
- gucci-flora-gorgeous-jasmine-edp: no current official page found. Gucci's US women's listing shows Orchid, Gardenia and Magnolia only; searches gave only retailers.
- tommy-hilfiger-tommy-edt: no official page found; only retailers came up, and uk.tommy.com failed to load.
- initio-oud-for-greatness-edp: the house page is live with notes, but it gives no concentration label.

**Main-catalogue fixes**
- nishane-hacivat-extrait: the current house page labels it "Extrait de Parfum", so the value changed from "Extrait" to "Extrait de Parfum". I updated the accessed date and replaced the old "recorded as Extrait" review note with a fix note. The id keeps its `-extrait` suffix.
- dior-miss-dior-edp: the current international page (E000001556) calls it a reinvented Miss Dior and credits no perfumer. Demachy is not mentioned. The formula_note now says only that, citing the current page. I removed the Türkiye source and the "Miss Dior Originale" clause, which rested on it, and added a review_notes line.

**Notes added:** paprika (spicy/sweet), frangipani (floral/sweet), gillyflower (floral/spicy) and sugar (sweet).

**Changed ids/concentrations:** none in this batch.

**Doubts for a reviewer**
- Bleu de Chanel EDT: the perfumer is disputed. Now Smell This and Bois de Jasmin (2010) credit Jacques Polge, and the current Chanel page names Olivier Polge as in-house perfumer creator. Most notes rest on those two 2010 press sources, because the house page names only cedar and sandalwood.
- Spicebomb: layers are house_prose (opening, heart, dry-down). Chilli (story text) and black pepper (callout label) are left out.
- La Bomba: the editorial page's meta description names other materials (wild berries, Venezuelan orchid, red amber); I ignored it. Pitaya is recorded as dragon fruit.
- Beach Walk: the house lists "transluzone" (a trade-name material); I left it out rather than guess its smell. The page shows "Preorder".
- For Him Bleu Noir EDP: blue cedar and ebony are named but not placed in a layer, so they are left out under D-011.
- Peony & Blush Suede: the product page gives one note per layer, so the notes are unlayered, with jasmine, rose and gillyflower added from the house's story page. Gillyflower is kept apart from carnation because the name is ambiguous.
- Amber Oud Gold Edition: the house shop page shows it "Sold Out" and names no oud. Bergamote 22: bergamot rests on the refill page only.
- Mandarine Basilic: the current pages quote Thierry Wasser; Now Smell This (2007) credits Marie Salamagne. The formula may have been reworked.
- Most launch years and perfumers are not_verified because of the 6-lookup budget; single press sources are recorded in each file.
- Computed accords: Phlur Vanilla Skin leads with woody ahead of sweet; Beach Walk has no floral, though ylang and heliotrope are in its heart (heliotrope maps powdery); Coach for Men leads with spicy. The others look plausible.
