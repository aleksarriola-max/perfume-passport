# Batch 20 report

**Counts:** 14 files written (12 live, 2 draft), 7 skipped, out of 21 assignments. Three of the seven skips are unfinished work: WebFetch hit its usage limit (resets 13:00 New York time, 16 Dec 2026) before they could be researched, so they need a retry, not a ruling. None of the 21 was already in the catalogue under another id. I checked by name across catalogue/perfumes and every batch folder. The near matches are Jubilation XXV (the men's companion, a different perfume) and Reflection Man (a companion launch). `npx tsx scripts/validate-batch.ts 20` reports 0 errors (2 warnings, both for the drafts), and `npm run validate` reports 0 errors (334 perfumes; batch 20 isn't merged).

**Assignments file:** batch 20's assignments.csv came without `id` and `house_key` columns. As in batch 19, I added both in front of the original columns (house,name,concentration) and changed nothing else. The one exception is the Jubilation id (see below). Existing house keys are reused: `loewe`, `amouage`, `roja`, `lancome` (for Maison Lancôme). New keys in batch-20/houses.yaml: shiseido (Japan), tamburins (South Korea), floris (Floris London, United Kingdom), l-artisan-parfumeur (France), goutal (France), imaginary-authors (United States), henry-rose (United States), maison-louis-marie (United States), ajmal (United Arab Emirates), ormonde-jayne (United Kingdom). The houses I skipped (natura, o-boticario, arabian-oud, etat-libre-d-orange) aren't added yet.

**Drafts**
- loewe-esencia-edt: the house pages (Malaysia, US) name only vetiver, lavender and tarragon. No second source with more notes was found, and the 1988 date came only from a retailer.
- l-artisan-parfumeur-mure-et-musc-edt: the house page names only lemon, blackberry and white musk. Perfume Shrine adds orange, mandarin and basil, but it is the only source for them. The year (1978, Bois de Jasmin and Perfume Shrine) and the perfumer (Jean Laporte, house page) are verified.

**Skipped**
- loewe-001-woman-edp: no current official page (D-019). Every perfumesloewe.com 001 Woman EDP URL now redirects to the homepage or a gift-set list, and only 001 Man shows in search suggestions.
- natura-essencial-edp: can't be identified, and the concentration isn't in the lists. "Essencial" is a line of 11 or more perfumes on natura.com.br (Portuguese), all labelled Deo Parfum, which isn't in lists.yaml. Aleks needs to say which one is meant and whether to add Deo Parfum.
- o-boticario-malbec-edt: the US house store titles it "Malbec Cologne for Men" (only the URL says eau-de-toilette) and names just one material, vanilla. Brazil labels the line Desodorante Colônia. Aleks needs to choose the label.
- arabian-oud-kalemat-edp: no house product page could be reached. The site's search and category pages load by JavaScript, and searches returned only retailers.
- etat-libre-d-orange-you-or-someone-like-you-edp, etat-libre-d-orange-fils-de-joie-edp, lancome-o-d-azur-edp: **not done, retry after the fetch limit resets.** Delete their skipped.csv lines when you write them, and add `etat-libre-d-orange` (France) to houses.yaml.

**Changed id/concentration**
- amouage-jubilation-25-extrait-de-parfum became **amouage-jubilation-25-woman-edp** (rule 6), with the name "Jubilation 25 Woman" as the house titles it. I found no current Amouage page for a Jubilation 25 extrait. The current house page sells the EDP (23% oil, sold out or unavailable, no discontinued wording), and Now Smell This and Kafkaesque both describe it as an EDP. The id in assignments.csv is updated, and the concentration column still shows the original assignment.
- Tamburins Chamo is **Perfume** and Maison Louis Marie No.04 is **Perfume Oil**, both the house's own labels (D-017), as assigned. Imaginary Authors' product page gives no label. The house's own help centre (imaginary-authors.gorgias.help, linked from the site) says every fragrance is an Eau de Parfum, so I used that.

**Notes added:** chamomile (aromatic, top; aromatic/fruity) for Chamo; hemlock (green, heart; green/woody) for Ormonde Woman's black hemlock.

**Synonyms and exclusions:** water violet as violet; oriental incense and frankincense as olibanum; labdanum ciste as labdanum; Sicilian lemon as lemon; green mandarin as mandarin; juniper berries as juniper; Jasmin de Grasse and jasmine absolute as jasmine; amber wood as amberwood; oak barrels as oak; white musk(s) as musk. Left out as generic: Chamo's "water" and "blond wood", Jake's House's "fresh marine", Reflection Woman's "tropical green leaves" and "tropical flowers", Danger's "wood notes", and Ormonde Woman's "grass oil" (it doesn't say which grass).

**other_versions:** none. Jubilation 25 Woman and Jubilation XXV (Man) are companion launches, not versions of one perfume, and Reflection Woman and Man are the same case. The Danger Pour Homme EDP on the Roja site isn't in the catalogue.

**Doubts for a reviewer**
- Stored copies: the fetch tool served undated stored copies of the house pages for Chamo (both), Eau d'Hadrien, Reflection Woman (Oman; the UAE URL failed), Danger Pour Homme and the US Shiseido page. Please spot-check that they are still up.
- Out of stock but current: Shiseido Zen UK (30 and 50 ml out of stock, 50 ml "last chance"), Ormonde Woman (all sizes sold out), Jubilation 25 Woman and Danger Pour Homme (0 in stock). None says discontinued, so all count under D-019.
- Ormonde Woman: the page heading says Eau de Parfum, but the copy says "new parfum strength". Please check whether this is now a Parfum.
- Shiseido Zen: the layers come from labelled prose ("At the top", "The heart", "The base note"), so the basis is `published`. The top sentence mentions a blue rose, which is recorded once, in the heart. The year isn't verified, because Shiseido had an earlier Zen (D-014 would apply).
- Jubilation 25 Woman: the house lists rose in both top and heart, and both are kept.
- Ajmal: the house title is "Evoke Silver Edition Eau de Parfum" (its URL says "for men"). The assigned name "Evoke Silver Edition for Him" is kept. Please check the display name.
- Perfumers and years left not_verified, each with whatever single source exists: Reflection Woman (NST 2007: Maurice Roucel, April 2007), Ormonde Woman perfumer (CaFleureBon: Geza Schoen and Linda Pilkington; Kafkaesque: Pilkington only), Jake's House year (Refinery29, April 2019), plus Zen year, Chamo, Floris No. 89, Memoirs of a Trespasser, No.04, Danger Pour Homme and the Ajmal perfumer. Eau d'Hadrien's perfumer (Annick Goutal) rests on the house page alone. Press co-credits weren't checked.
- Computed accords: Floris No. 89 leads floral (geranium, rose, ylang) ahead of woody and citrus, though it reads as an aromatic citrus. Ajmal leads floral (orange blossom, violet). Danger Pour Homme shows woody, floral, green, fresh, spicy and no leathery, despite its leather, cumin and ambergris, because the base is long and spread thin. Jake's House shows only three accords. The others look plausible.

## Update 2026-12-20 (second pass)

**Counts now:** 23 files in perfumes/ (20 live, 3 drafts), 5 skipped. Skipped now: loewe-001-woman-edp, o-boticario-malbec-edt, arabian-oud-kalemat-edp, etat-libre-d-orange-fils-de-joie-edp, lancome-o-d-azur-edp. The first 14 files had already been merged into catalogue/perfumes by the time of this pass, so `npx tsx scripts/validate-batch.ts 20` now also prints duplicate-id errors for those 14 (merge artefacts, not data errors). It reports no other errors, and `npm run validate` reports 0 errors (366 perfumes).

**Done this pass**
- etat-libre-d-orange-you-or-someone-like-you-edp (draft): the house page (EDP, stored copy of 20 Dec) names no notes. Now Smell This (2017) names rose, mint and "herbs", a single source, so no notes are recorded. Year 2017 (NST, Undina) and perfumer Caroline Sabas (house page, NST) are verified. Undina's pyramid cites Fragrantica and was not used. House `etat-libre-d-orange` (France) added.
- etat-libre-d-orange-fils-de-joie-edp: skipped. Fils de Joie is a Serge Lutens perfume, and the nearest ELdO name is Fils de Dieu. Aleks should say which is meant.
- lancome-o-d-azur-edp: skipped. The only Ô d'Azur found is an Eau de Toilette from 2010, and the US house fragrance listing has no Ô d'Azur or Maison Lancôme item.
- Natura Essencial (Aleks's ruling; Deo Parfum, house `natura`, Brazil): the natura-essencial-edp skip is replaced by 8 live passports from the house's own Portuguese pages: Essencial Masculino, Exclusivo, Único, Oud, Mirra, Elixir, Ato and Oud Pimenta (ids natura-essencial-<name>-masculino-deo-parfum). All have the house's labelled top, body and base notes except Elixir, which names only four materials without layers (unlayered). Left for later (the category page lists 11 unique products, all masculine, plus feminine ones with no product URL): Oud Vanilla, Sentir Intenso and Atrai. Launch years and perfumers are not verified for all 8.
- New notes: cumaru, ishpink, priprioca, copaiba, breu, ambrocenide, gurjun balsam, carrot, wheat, pomelo (all added to batch-20/notes.yaml). Please check the mappings, especially cumaru (amber/sweet) and priprioca (woody/green), which are my judgement.
- Doubts: all Natura pages were stored copies; each shows a price and an add-to-bag button but I recorded no prices. Elixir's page says "floral" in its characteristics list but describes a woody scent. Left out as generic or unclear: pataqueira, "aromático fresco", aquatic notes, sun and Brazilwood-flower accords, "coentro rosa", "piper".
