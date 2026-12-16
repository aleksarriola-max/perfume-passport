# Batch 17 report

**Counts:** 18 files written (17 live, 1 draft). 5 assignments skipped. None was already in the catalogue under another id (checked by name across catalogue/perfumes and all batch folders). `npx tsx scripts/validate-batch.ts 17` reports 0 errors, and `npm run validate` reports 0 errors (291 perfumes).

**Assignments file:** batch 17's assignments.csv came without `id` and `house_key` columns. As in batches 13 to 16, I added both in front of the original columns (house,name,concentration) and changed nothing else. All 19 houses were already in catalogue/houses.yaml, so the ids use those keys (`kilian`, `dolce-and-gabbana`, `jo-malone-london` and so on) and the usual suffixes (`-perfume`, `-extrait-de-parfum`, `-cologne`, `-mist`). houses.yaml is empty.

**Draft**
- diptyque-eau-rose-edt: only 3 notes. The current house page names Damascena and Centifolia rose (one note), a litchi accord and ambroxan. The two 2012 press lists (Now Smell This, Perfume Shrine) describe the launch formula, and the current page differs from them, so they are not used.

**Skipped**
- phlur-mood-ring-edp: no current house page. The Mood Ring handles fail, and the indexed one now opens a collection that no longer lists it.
- xerjoff-alexandria-ii-edp: the house label is unclear. The current page says "Type: Perfume", its URL says parfum and its image files say eau-de-parfum. The pyramid is there if Aleks rules on the label.
- kayali-deja-vu-white-flower-edp: the house page gives no concentration (it says only "floral perfume"), and only retailers say EDP. Vanilla 28 took its EDP from press. I didn't do that here because the brief says the concentration must be the house label.
- prada-candy-edp: the indexed prada.com Candy URLs open the home page, and the prada-beauty.com URL fails.
- hermes-un-jardin-a-cythere-edt: the hermes.com pages exist in search results, but the US and AU pages both failed to load. Not written from retailers.

**Notes added:** macadamia (gourmand, heart; sweet/woody), white chocolate (gourmand, heart; sweet/musky), coconut blossom (floral, base; sweet/floral). All three are for Cheirosa 71.

**Changed id/concentration:** none. Kilian Black Phantom uses the house label Perfume (D-017). Press calls it EDP. Wulong Cha uses the house's Extrait de Parfum.

**Doubts for a reviewer**
- D&G K EDP: the house page names only lemon, fig and cedar. The full labelled pyramid comes from GCI and Fashion Headline. The launch year is left not_verified because, by rule 9, it should be the original K EDT's year (probably 2019). If Aleks treats the EDP as its own composition (D-014), 2020 is verified.
- Royal Oud and Percival: the current house pyramids differ from the launch press lists, which may mean a reformulation. No source documents one, so only the current house notes are used. Both pages showed every size sold out, but they are current product pages.
- Blackberry & Bay: the house pyramid has 3 notes. Grapefruit and vetiver come from two 2012 press sources. They don't contradict the current page, so I kept them. Please check that this reading of the current-formula rule is right.
- Black Phantom: I left out "cyanide" (a bitter-almond effect, not a material). Sugar cane is recorded as sugar. Sandalwood is excluded per D-011.
- Soleil Blanc: the coco de mer accord is recorded as coconut. Without it there would be exactly 4 notes. Oud Satin Mood's "vanilla amber accord" is split into vanilla and amber, as in Grand Soir.
- MFK 724: the layers are house_prose (the house gives the order). NST labels the same layers top/heart/base, but it is a single source.
- Nishane Wulong Cha: oolong tea is recorded as tea. The perfumer and year (Jorge Lee, 2013) come from a CaFleureBon title I only saw in search results.
- Many launch years and perfumers are not_verified because of the 6-lookup budget. Each file records what it has.
- Computed accords: Percival leads with spicy (cardamom, pink pepper) over aromatic, though it reads as a lavender aromatic. Kilian Black Phantom shows smoky from coffee and no woody. Cheirosa 71 shows aquatic from sea salt. The others look plausible.
