# Batch 111 - Rasasi (house sweep)

**Counts:** 68 new files written: **60 live, 8 draft**. 104 assignment lines in skipped.csv (2 are already in the catalogue, 26 are Occidental EDPs with no named material; the rest are explained below). validate-batch 111: 0 errors.

**Source:** the house's own site, rasasi.com (Oriental list `/product/ORIENTAL`, Occidental list `/product/OCCIDENTAL`). The site has no page per fragrance: each product opens as a detail panel on the list URL, so every passport cites that list URL. Read in Chrome (own tab, closed at the end); the panel texts were read by opening each item in the page. No block, captcha or robots.txt was bypassed.

**Drafts (8):** Afshan (no named notes), Arba Wardat for Women (3 notes), Dhan Al Oudh Al Nokhba (3 distinct), Dhan Oudh Al Combodi (3 distinct), Rasasi Pearl (2), Romance (2), Beauty Art (3), Hope Women (3).

**Skipped (see skipped.csv):**
- Gift packs with one shared text and no per-fragrance notes: 6 Junoon, 3 La Yuqawam Pour Femme variants, 3 Musk (Hareer, Naqaya, Sharqi).
- Already in catalogue: Hawas for Him, La Yuqawam Pour Homme (Hawas Ice is in the catalogue too but is not on the house list).
- 13 "Concentrated Perfume" items (Zakerat Al Sharq x2, Wahami, Rabwa, Sonia, Amber Ood, Attar Al Oudh, Attar Mubakhar, Mukhallat Aloudh, Romance, Dhanal Oudh Nafees, concentrated Oudh Siufi and Dhan Oudh Al Combodi): the house's label is not in lists.yaml (it does not say oil or attar).
- 40 incense, bakhoor, oudh moattar, ambience sprays (Hums), and water-based room fragrances (Perfume Aqua): not wearable fragrances.
- Occidental entries labelled only "French Spray" or with no concentration (Blue for Men, Hope Men, Jewel, L'Incontournable, Royale Men, Wisdom, Catherine, Feelings), two empty entries, and the "Twinkle"/"Vanity" entry whose text and title disagree.
- 26 Occidental EDPs whose text names no material (Adorable, Ambition x2, Blue Lady, Chastity x2, Cherish, Confidence Homme, Deserve x2, Emotion x2, Fighting Temptation, First Love, Instinct(s) x2, Knowledge, Rasasi Life, Rasasi Pour Femme, Relation x2, Royale Women, Seduction, Truly for Men, Twinkle, Admire): the schema needs editorial values that would be guesses.

**Perfume Oil:** the three Nebras Al Ishq (Wahaj, Shorouk, Noor) are called "fragrance oils" by the house, so they are Perfume Oil (D-017).

**Notes added:** iris leaves, mugwort, pimento leaf. Mapped to existing notes: nagarmotha to cypriol, baie rose to pink pepper, orris to iris, Gurjum to gurjun balsam, Armoise to artemisia, cassis merged into blackcurrant, Amberextreme to amber xtreme.

**Doubts for a reviewer:**
- Occidental list looks like a legacy catalogue (old text, typos, duplicated entries, stale panels). 11 of its fragrances were added; confirm they are current (D-019).
- Some panels loaded stale text when read fast (Abyan onwards); those were re-read one by one and the text checked against the title. All files use re-verified text.
- Page misspellings were read as the obvious material (listed in each file's review_notes), e.g. Bargamot, Peer, Vanila, Pathouli, Germanium (geranium), Canberry (cranberry), Tamarin (tamarind). Unclear ones were dropped: "Rise", "Samba", "Galaic Wood", "Coca Flower", "ciste germanium".
- Dhan Al Oudh Al Nokhba prints its lines in the order Top, Base, Middle; recorded under the labels as printed.
- Shuhrah Pour Homme/Femme and Rumz 9325 Pour Elle: the intro prose names materials that differ from the labelled pyramid; the labelled pyramid was used.
- Qasamat Morhaf: the house labels only top and middle notes, so no base is recorded.
- Launch years and perfumers are not_verified everywhere (not on the pages; only house pages were allowed).
- Computed accords look fair. Afshan, Arba Wardat, Beauty Art, Romance, Rasasi Pearl are drafts with thin note lists.
