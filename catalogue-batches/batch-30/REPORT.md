# Batch 30 report

**Counts:** 20 files written (17 live, 3 draft), 9 lines in skipped.csv (2 perfumes skipped, 7 ids replaced). Validator: 0 errors. None of the 22 was already in catalogue/perfumes under another id (Givenchy Very Irrésistible is a different product from the existing Irresistible). All 22 were reached; no tool usage limit was hit. About 4 to 6 lookups per perfume (house page, regional page, press for year and perfumer).

**Drafts**
- chanel-allure-edp: Chanel US and UK pages name only mandarin, rose and vanilla (3 notes).
- chloe-atelier-des-fleurs-rosa-damascena-edp: house names only the rose (1 note); perfumer Amandine Clerc-Marie is verified.
- kenzo-l-eau-kenzo-pour-femme-edt: lotus, peach and (US page) frosted mint (3 notes); perfumer Olivier Cresp from the France page.

**Skipped**
- jil-sander-sun-edt: jilsander.com lists only the Olfactory Series; the only Sun page (store.jilsander.com) was unreadable (robots.txt unreachable, not bypassed). No current page (D-019).
- cacharel-anais-anais-edt: cacharel-parfums.com unreadable (robots.txt unreachable, not bypassed); other results retailers only.

**Changed id/concentration** (old ids in skipped.csv with "Replaced by")
- kenzo-l-eau-par-kenzo-pour-femme-edt -> kenzo-l-eau-kenzo-pour-femme-edt (house name).
- giorgio-armani-si-intense-edp -> giorgio-armani-si-eau-de-parfum-intense (name Sì, house label Eau de Parfum Intense).
- narciso-rodriguez-musc-noir-edp -> narciso-rodriguez-for-her-musc-noir-edp (house title Musc Noir for Her).
- rochas-femme-edp -> rochas-femme-edt (Rochas sells Femme as an Eau de Toilette).
- clean-reserve-warm-cotton-edp -> clean-reserve-warm-cotton-perfume (house label "Perfume", D-017).
- skylar-vanilla-sky-edp -> skylar-vanilla-sky-perfume (house label "perfume", D-017).
- chloe-atelier-des-fleurs-rose-edp -> chloe-atelier-des-fleurs-rosa-damascena-edp (house title).

**New houses:** clean-reserve (United States), floral-street (United Kingdom), skylar (United States). jil-sander was not needed (skipped).

**Notes added (notes.yaml):** lychee blossom.

**Verified years/perfumers:** Allure 1996 and Polge (Now Smell This + Wikipedia); Cristalle 1974 (Bois de Jasmin + NST); Paris 1983 and Grojsman; Love Story 2014 and Anne Flipo; Gentleman Society 2023 and Lernout/Dubreuil; Insolence 2006 and Roucel; Sì Intense 2014; Musc Noir 2021; Libre Flowers & Flames 2024 and Flipo/Benaïm (house press release, one source); Rochas Femme perfumer Roudnitska; Fusion d'Issey perfumer Nathalie Lorson; Boss Alive perfumer Annick Ménardo; Neon Rose perfumer Jérôme Epinette. Others not_verified.

**Doubts for Aleks**
- Rochas Femme launch year disputed: rochas.com says 1948, Interparfums, CaFleureBon and NST say 1944 (shown). The Interparfums page lists a different pyramid and no concentration; not used for notes.
- Cristalle perfumer disputed (NST: Henri Robert; Bois de Jasmin adds Roudnitska). Launch year is the 1974 original; the EDP is a 1993 Polge version (formula_note).
- Armani Code Femme: the Australian and UK house pages differ (AU: orange blossom, sambac jasmine, ginger, woody/honey/amber; UK: orange blossom, ginger, honey, sandalwood). Merged unlayered; please check against the live pages. No year or perfumer.
- Sì Intense: Australian page has Top/Heart/Base tabs, Canadian does not assign tiers, so unlayered; patchouli (sourcing mention only) left out. The 2023 refillable edition may have a newer formula.
- Lancôme Poême: Bois de Jasmin says 1995 by Jacques Cavallier (one source); the current notes may be a newer version, so year and perfumer stay not_verified.
- Guerlain Insolence: house title is "Les Légendaires Insolence"; named Insolence per other regional pages. "Red fruit" left out.
- Libre Flowers & Flames: house page notes (lily, coco palm flower, orange blossom, lavender) differ from the press release (tuberose, orange blossom absolute); house page used.
- Fusion d'Issey: the current page matches a 2020 Nathalie Lorson composition; if it is a new composition under an old name (D-014) the year would be 2020, but only one source dates it, so year not_verified.
- Mappings by judgement: Neon Rose "cassis kir" -> blackcurrant; Vanilla Sky "Cappuccino" -> coffee; Love Story "stephanotis jasmine" -> stephanotis; Very Irrésistible violet -> violet leaf (house detail list); Fusion d'Issey "coconut water accord" -> coconut.
- Computed accords: Musc Noir shows no musky accord (musk is a single note with suede, plum and heliotrope outweighing it); Vanilla Sky shows no gourmand-type accord beyond sweet; Boss Alive has no citrus. All follow the mapping; none was bent.
