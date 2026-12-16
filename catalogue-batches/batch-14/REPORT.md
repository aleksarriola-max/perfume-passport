# Batch 14 report

**Counts:** 16 files written (14 live, 2 draft). 4 skipped. skipped.csv has 5 lines: the 4 skips plus 1 id change. `npx tsx scripts/validate-batch.ts 14` reports 0 errors, and so does `npm run validate` (251 perfumes, 0 errors).

**Assignments file:** batch 14's assignments.csv came without `id` and `house_key` columns. As in batch 13, I added both in front of the original columns (house,name,concentration) and changed nothing else. The ids follow catalogue suffixes: `-edp`, `-edt`, `-mist` (as sol-de-janeiro-cheirosa-62-mist), `-fragrance-mist`, `-fine-fragrance-mist` and `-extrait-de-parfum`.

**Drafts**
- dior-dior-homme-edt: only 3 notes. Both the UK and US Dior pages name Atlas cedar, patchouli and Haitian vetiver, plus "spices" without naming any.
- diptyque-orpheon-edp: only 3 notes. The house page names juniper berry, cedar and tonka bean. A promotional block about a larger format mentions iris; I left it out.

**Skipped**
- bath-and-body-works-japanese-cherry-blossom-fine-fragrance-mist: bathandbodyworks.com and .ca both return a captcha page, so the official page couldn't be read.
- bath-and-body-works-champagne-toast-fine-fragrance-mist: not attempted. It is on the same blocked site.
- taylor-swift-wonderstruck-edp: no current official page. It is reported discontinued, and only resellers came up.
- paris-hilton-paris-hilton-edp: no current official product page. The Parlux brand page lists it, but with no product page, label or notes.

**Changed ids and names**
- chanel-gabrielle-edp became chanel-gabrielle-chanel-edp. The house name is "Gabrielle Chanel".
- dior-joy-edp keeps its id. The name is the house's "JOY by Dior".

**Miss Dior refresh (catalogue/perfumes/dior-miss-dior-edp.yaml):** I added patchouli and rosewood (both "accords") from the current international Dior page (E000001556). The list stays unlayered, because the page gives no layers or order. The "almond-toned" vanilla is a description, so I added no almond note. Perfumer stays not_verified. I also updated the accessed date and added a review_notes line.

**Houses added:** none. Bath & Body Works and Taylor Swift would need entries, but both houses' assignments were skipped.

**Notes added:** apple blossom (floral/fresh), cherry blossom (floral/powdery), fig (fruity/green), hazelnut (sweet/woody), whipped cream (sweet/musky), turkish delight (sweet/floral), poppy (floral/powdery), palo santo (woody/smoky) and ebony (woody/smoky). The catalogue had fig leaf, fig sap and fig wood, but no plain fig.

**Doubts for a reviewer**
- Love Spell: the base line came back cut off. I kept musk with no display variant and dropped "Blonde Woods" as generic. The fetch tool served a stored copy of the US page dated 2026-10-14.
- Bare Vanilla: "Spun Sugar" is recorded as cotton candy. This replaces batch 13's skip, now that Fragrance Mist is in lists.yaml.
- Cheirosa 40: the fetched copy's browser title said "Bom Dia Bright Mist". The heading and notes are Cheirosa 40's.
- R.E.M.: the concentration and the 2020 launch year come from the LUXE Brands (licensee) release. The current page lists quince and marshmallow where the 2020 release listed pear, so I used the current list.
- JOY by Dior: the notes and perfumer rest on tr.dior.com, with LVMH as a second source for the perfumer. dior.com names no materials. A separate EDP Intense exists.
- Kayali, Xerjoff and Amouage pages are live, but those products showed as out of stock, sold out or pre-order.
- Thé Noir 29: the source is the house's Eau de Parfum refill page. The main page names no notes and no concentration.
- Paradigme: the house places "airy musks" in the top, so musk is in the top layer.
- Nishane Ani uses "Extrait de Parfum" (the house label), but nishane-hacivat-extrait uses "Extrait".
- Dior Homme EDT: the 2005 launch year is cited from dior-dior-homme-intense-edp's sources. The perfumer of the 2020 rework is unverified.
- Miss Dior's formula_note still credits Demachy, from a page about the previous version.
- Most launch years and many perfumers are not_verified because of the 6-lookup budget.
- Accessed dates are the real access dates: 2026-12-15 and 2026-12-16.
- Computed accords: Gabrielle Chanel computes only floral and sweet, and Dior Homme EDT only woody and smoky. Love Spell has 3 accords. Thé Noir 29 puts aromatic (from bay) first, ahead of its tea theme. The others look plausible.
