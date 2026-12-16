# Batch 16 report

**Counts:** 12 files written (10 live, 2 drafts). 10 assignments skipped: 1 replaced by a renamed passport, 9 not possible. None was already in the catalogue. `npx tsx scripts/validate-batch.ts 16` reports 0 errors, and `npm run validate` reports 0 errors (279 perfumes).

**Assignments file:** batch 16's assignments.csv came without `id` and `house_key` columns. As in batches 13 to 15, I added both in front of the original columns (house,name,concentration) and changed nothing else. Ids use catalogue house keys where they exist (`frederic-malle`, `penhaligon-s`, `chloe` and so on) and the usual suffixes. The new concentrations use `-cologne-absolue` and `-extrait-de-parfum`, as in nishane-ani-extrait-de-parfum.

**Drafts**
- penhaligon-s-the-tragedy-of-lord-george-edp: only 3 notes (ambrox, rum, tonka bean) on the house page and in Now Smell This. FashionNetwork names brandy and shaving soap instead, but it is a single source.
- chloe-nomade-edp: only 3 notes (Mirabelle plum, freesia, oak moss). The house page and two press sources name only these.

**Skipped**
- frederic-malle-une-rose-edp: replaced by frederic-malle-rose-tonnerre-edp (see below).
- escentric-molecules-molecule-01-edt: a single molecule (Iso E Super). O-001 is open, and its default leaves these out.
- juliette-has-a-gun-not-a-perfume-edp: the house page says it is made of one ingredient (Cetalox), so the O-001 default applies.
- atelier-cologne-orange-sanguine-cologne-absolue: ateliercologne.com shows Orange Sanguine only as a collection entry, with the perfumer but no concentration label and no notes. Retailers now mostly call it Eau de Parfum.
- commodity-book-edp: the house sells Book only as Personal, Expressive and Bold. They are given by percentage, with different notes and perfumers, and none is labelled Eau de Parfum.
- snif-mood-ring-edt: no such Snif product found. Mood Ring is a Phlur Eau de Parfum, so the assignment may have mixed up the houses.
- hollister-canyon-escape-edt, nautica-voyage-edt: the house sites block the fetch tool (robots) or fail to load, and searches returned only retailers.
- adidas-ice-dive-edt: three searches returned only retailers. I found no adidas or Coty product page.
- bvlgari-aqva-pour-homme-edt: no Aqva page found on bulgari.com. The US Pour Homme collection page and the fragrance menu leave out Aqva, and the Aqva URLs I guessed fail. It may be discontinued.

**Houses added:** memo-paris, maison-crivelli, ex-nihilo, dossier, ellis-brooklyn. The houses that were skipped (Atelier Cologne, Escentric Molecules, Juliette Has a Gun, Commodity, Snif, Hollister, Nautica) were not added.

**Notes added:** wine lees (gourmand, heart; fruity/sweet).

**Changed id/name**
- frederic-malle-une-rose-edp became frederic-malle-rose-tonnerre-edp, named "Rose Tonnerre". Malle now sells Une Rose only under that name. Now Smell This (Jan 2022) says "Rose Tonnerre, née Une Rose" and reports that the scent is unchanged. This is recorded in formula_note. The old id is in skipped.csv as replaced.
- Hibiscus Mahajád uses the house spelling, with the accent.

**Doubts for a reviewer**
- Gentle Fluidity Gold: the house sells it as "gentle Fluidity Gold Edition". The perfumer rests on the LVMH (owner group) news page, which I counted as official, in line with D-010. The house page calls juniper a top note and musks base notes, but gives no full pyramid, so the notes are unlayered.
- Luna: the house page spells the perfumer "Alienor Massanet". I recorded the usual spelling, Alienor Massenet. Ellis Brooklyn's "JEROME EPINETTE" is recorded as Jérôme Epinette.
- Carnal Flower: the house names camphor and "spices" as facets. I left them out. Bois de Jasmin lists more notes (bergamot, ylang-ylang, jasmine, orange blossom, coconut) that the house does not name.
- Fleur Narcotique: Petalia™ (a trade-name material) is left out rather than guess its smell, as with transluzone in batch 15.
- Hibiscus Mahajád: the house's note list is poetic. "Black gold" (possibly oud) is left out. Hibiscus tea is recorded as hibiscus and vanilla orchid as vanilla.
- Most launch years are not_verified because of the 6-lookup budget. Each file records the one press source it has. Luna (2016, house page), Lord George (2016) and Nomade (2018) are verified.
- Computed accords: Carnal Flower leads with fruity and aquatic, from watermelon and melon, ahead of floral, though it is a tuberose perfume. Its house-named notes are only melon, watermelon, tuberose and musk. Dossier Ambery Saffron leads with woody and has no spicy, although saffron is its top note. Rose Tonnerre leads with woody (truffle, patchouli) ahead of floral. The others look plausible.
