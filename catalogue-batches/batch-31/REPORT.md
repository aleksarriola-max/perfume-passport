# Batch 31 report

**Counts:** 20 files written (19 live, 1 draft), 6 lines in skipped.csv (2 perfumes skipped, 4 ids replaced). Validator: 0 errors. None of the 22 was already in catalogue/perfumes under another id. All 22 were reached; no tool usage limit was hit. About 4 to 7 lookups per perfume. Several house sites (Phlur, Henry Rose, some Penhaligon's and Maison Louis Marie URLs) returned fetch errors on guessed URLs; correct pages were found through search.

**Drafts**
- victoria-s-secret-tease-edp: the house names only three notes (white gardenia, Anjou pear, black vanilla).

**Skipped**
- phlur-mango-skin-edp: Phlur sells Mango Mood (a body mist), no Mango Skin perfume. Not substituted.
- henry-rose-queen-of-the-night-edp: henryrose.com has no Queen of the Night (Queens & Monsters, Dark Is Night etc. exist). Not substituted.

**Changed id/concentration** (old ids in skipped.csv with "Replaced by")
- maison-louis-marie-no-02-le-long-fond-perfume -> ...-edp and no-13-nouvelle-vague-perfume -> ...-edp: the house sells Eau de Parfum and Perfume Oil, never "Perfume". Only the EDPs were written (the Perfume Oils would be their own passports, D-020).
- maison-louis-marie-no-09-vallee-de-larmes-perfume -> maison-louis-marie-no-09-vallee-de-farney-edp: the house's No.09 is Vallée de Farney; "Vallée de Larmes" does not exist. Treated as the same slot by number; please confirm it is the intended scent.
- floris-santal-edp -> floris-santal-edt: Floris sells Santal as an Eau de Toilette; Santal Intense (EDP) is a different perfume and was not written.
- Kilian Roses on Ice does exist (house label "Perfume", D-017), so it was kept as assigned. Ellis Brooklyn Salt exists on the house site as Salt Eau de Parfum, kept.

**New houses:** none (all 14 already in catalogue/houses.yaml; houses.yaml has only a comment).

**Notes added (notes.yaml):** apricot blossom, hinoki, agave, vanilla leaf, dune grass, iso e super, civettone, firsantol.

**Verified years/perfumers**
- Cheirosa 59: 2024 and Jérôme Epinette (GCI Magazine + Beauty Packaging). Cheirosa 39: Epinette (house blog); year not verified. Cheirosa 76 (ex After Hours): 2023 and Gino Percontino (house blog, one official source).
- Cape Heartache: 2013 and Josh Meyer (ÇaFleureBon + Now Smell This). Glossier You Doux: 2024 and Frank Voelkl (NST + The Zoe Report). Sartorial: 2010 and Bertrand Duchaufour (Candy Perfume Boy + NST). Perseus: 2024 (Beauty Packaging + Beauty News NYC). Roses on Ice: 2020 and Frank Voelkl. Ellis Salt: perfumer Pierre Negrin (house page). Others not_verified.

**Doubts for Aleks**
- Victoria's Secret mists: US pages are stored copies; Velvet Petals heart line is cut off ("Cocon...ut Milk, Sugared Apricot Blossom"), so coconut milk is left out. Pure Seduction base "Rose Wood" appears on a cut-off line on the US page and plainly on the Canada page (cited both).
- Cheirosa 59 and 39: a second notes block lower on each page contradicts the main "Fragrance Notes" section (59 puts vanilla orchid and whipped amber under Top; 39 differs on vanilla and praline). The main section was used.
- Beauty Packaging's Cheirosa 59 body text says January 2023 while the article is dated Jan 2024 (read as a typo). Cheirosa 76's 2023 year rests on the house blog introducing it as a limited edition.
- Penhaligon's Sartorial: the house lists only three key notes (cardamom, lavender, patchouli); leather, vanilla and tonka bean come from the UK description text. The NST review does not state the year itself.
- Perseus: "Grey Amber" mapped to amber (could mean ambergris). No perfumer found; left not_verified.
- Ormonde Jayne Tolu: house pyramid used; Moroccan rose appears only in the separate "Perfume notes" summary and is left out (D-011). Year and perfumer credits conflict between sources, so not verified.
- Imaginary Authors: product pages show only "Fragrance"; Eau de Parfum comes from the house help centre (as for Memoirs of a Trespasser). Saint Julep year/perfumer rest on one press source (ÇaFleureBon 2017), so not verified. "Grisalva", "Old Growth" and "Mountain Fog" left out. Cape Heartache's launch year is inferred from Nov/Dec 2013 reviews.
- D.S. & Durga I Don't Know What: notes are aroma chemicals as the house lists them; "Vetiver Acetate" is mapped to vetiver, "Ambrox Super" to ambroxan, "Muscone" (Rose Atlantic) to musk.
- Computed accords: Glossier You Doux shows amber and smoky ahead of musky/woody despite the "soft woody" description (palo santo, myrrh, frankincense mapping); Pure Seduction and Velvet Petals mists lean woody/musky from their base lists; Tease (draft) shows sweet, floral, fruity. All follow the mapping; none was bent.
